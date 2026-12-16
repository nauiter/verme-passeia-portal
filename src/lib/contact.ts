import { z } from "zod";
import { CONTACT_LIMITS, hasHeaderBreak } from "../../supabase/functions/_shared/contact-rules";

export const contactSchema = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(1).max(CONTACT_LIMITS.name).refine(value => !hasHeaderBreak(value)),
  email: z.string().trim().toLowerCase().email().max(CONTACT_LIMITS.email).refine(value => !hasHeaderBreak(value)),
  subject: z.string().trim().max(CONTACT_LIMITS.subject).refine(value => !hasHeaderBreak(value)),
  message: z.string().trim().min(1).max(CONTACT_LIMITS.message),
  pageUrl: z.string().url().max(CONTACT_LIMITS.pageUrl).refine(value => {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
  }),
  trap: z.string().max(200).default(""),
});