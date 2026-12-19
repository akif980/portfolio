"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { LoaderCircle, Send } from "lucide-react";
import { z } from "zod";
import { site } from "@/content/site";
import { ease, spring } from "@/lib/motion";
import { contactSchema } from "@/lib/validation";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "success" | "error" | "fallback";
type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const fieldClasses =
  "peer w-full rounded-md border bg-bg-muted/40 px-4 pb-2 pt-6 text-text outline-none transition-colors duration-200 placeholder-transparent focus:border-accent";

const labelClasses =
  "pointer-events-none absolute left-4 top-4 origin-left text-text-subtle transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

/**
 * Contact form with floating labels, inline validation and a button that morphs through
 * sending and sent states (the check mark draws itself). If the server has no mail service
 * configured it hands the message to the visitor's email app instead.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const enabled = site.contactFormEnabled;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || status === "sending") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const result = contactSchema.safeParse(data);

    if (!result.success) {
      const fieldErrors = z.flattenError(result.error).fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      });
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      if (response.status === 501) {
        // No mail service configured yet: open the visitor's email app with the message filled in.
        const { name, message } = result.data;
        const subject = encodeURIComponent(`Portfolio message from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${result.data.email})`);
        setStatus("fallback");
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} noValidate className="relative">
      <fieldset
        disabled={!enabled}
        className={cn("m-0 min-w-0 space-y-4 border-0 p-0", !enabled && "opacity-60")}
      >
      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {(
        [
          { name: "name", label: "Your name", type: "text", autoComplete: "name" },
          { name: "email", label: "Email address", type: "email", autoComplete: "email" },
        ] as const
      ).map((field) => (
        <div key={field.name} className="relative">
          <input
            id={`contact-${field.name}`}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            placeholder=" "
            aria-invalid={Boolean(errors[field.name])}
            aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
            className={cn(fieldClasses, errors[field.name] ? "border-danger" : "border-border")}
          />
          <label htmlFor={`contact-${field.name}`} className={labelClasses}>
            {field.label}
          </label>
          <FieldError id={`contact-${field.name}-error`} message={errors[field.name]} />
        </div>
      ))}

      <div className="relative">
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder=" "
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(fieldClasses, "resize-none", errors.message ? "border-danger" : "border-border")}
        />
        <label htmlFor="contact-message" className={labelClasses}>
          Your message
        </label>
        <FieldError id="contact-message-error" message={errors.message} />
      </div>

      <div className="relative">
        <m.button
          type="submit"
          disabled={sending || !enabled}
          whileHover={sending || !enabled ? undefined : { scale: 1.02 }}
          whileTap={sending || !enabled ? undefined : { scale: 0.97 }}
          transition={spring.snappy}
          className={cn(
            "group relative flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-md px-6 font-medium transition-colors duration-300",
            status === "success" ? "bg-success text-bg" : "bg-accent text-bg",
          )}
        >
          {/* Light band that sweeps across on hover. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100"
          />
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={status === "sending" ? "sending" : status === "success" ? "success" : "idle"}
              className="relative flex items-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: ease.out }}
            >
              {sending ? (
                <>
                  <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
                  Sending…
                </>
              ) : status === "success" ? (
                <>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
                    <m.path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, ease: ease.out }}
                    />
                  </svg>
                  Message sent
                </>
              ) : (
                <>
                  {enabled ? "Send message" : "Form unavailable"}
                  <Send
                    aria-hidden="true"
                    className="size-5 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1.5 group-hover:rotate-12"
                  />
                </>
              )}
            </m.span>
          </AnimatePresence>
        </m.button>

        {/* Success: a burst of confetti dots from the button. */}
        {status === "success" &&
          Array.from({ length: 16 }, (_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            const distance = 70 + (i % 3) * 28;
            const colors = ["var(--accent)", "var(--accent-2)", "var(--success)"];
            return (
              <m.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 size-2 rounded-full"
                style={{ background: colors[i % 3] }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(angle) * distance,
                  y: Math.sin(angle) * distance,
                  opacity: 0,
                  scale: 0.3,
                }}
                transition={{ duration: 0.9, ease: ease.out }}
              />
            );
          })}
      </div>

      <p role="status" aria-live="polite" className="min-h-6 text-sm">
        {!enabled && (
          <span className="text-text-muted">
            The form is switched off for now. Please email me at{" "}
            <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
              {site.email}
            </a>
            .
          </span>
        )}
        {status === "success" && (
          <span className="text-success">Thanks! I&apos;ll get back to you soon.</span>
        )}
        {status === "fallback" && (
          <span className="text-text-muted">
            Opening your email app so you can send it from there.
          </span>
        )}
        {status === "error" && (
          <span className="text-danger">
            Something went wrong. Please try again, or email me directly.
          </span>
        )}
      </p>
      </fieldset>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <m.p
          id={id}
          role="alert"
          className="mt-1.5 text-sm text-danger"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {message}
        </m.p>
      )}
    </AnimatePresence>
  );
}
