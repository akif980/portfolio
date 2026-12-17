import { z } from "zod";

/** Contact form schema. Used on the client for inline errors and on the server before sending. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message is too long."),
  // Honeypot: real users leave this empty. Bots tend to fill it in.
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
