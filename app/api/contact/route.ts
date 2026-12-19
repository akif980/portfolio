import { z } from "zod";
import { site } from "@/content/site";
import { contactSchema } from "@/lib/validation";

/**
 * Contact form endpoint. Validates the message, drops obvious bots (filled honeypot),
 * then forwards it to Formspree. Without FORMSPREE_ID it answers 501 so the form can fall
 * back to the visitor's own email app. Message contents are never logged.
 */
export async function POST(request: Request) {
  if (!site.contactFormEnabled) {
    return Response.json({ error: "disabled" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (typeof body === "object" && body !== null && "website" in body && body.website) {
    return Response.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "validation", fields: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }

  const formId = process.env.FORMSPREE_ID;
  if (!formId) {
    return Response.json({ error: "not_configured" }, { status: 501 });
  }

  const { name, email, message } = parsed.data;
  try {
    const response = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, message }),
    });
    if (!response.ok) {
      return Response.json({ error: "delivery_failed" }, { status: 502 });
    }
  } catch {
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
