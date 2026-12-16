import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { notifyOwner } from "npm:@lovable.dev/email-js@^0.12.0";
import { z } from "npm:zod@3.25.76";
import { CONTACT_LIMITS, hasHeaderBreak, isContactSpam } from "../_shared/contact-rules.ts";

const schema = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(1).max(CONTACT_LIMITS.name).refine(v => !hasHeaderBreak(v)),
  email: z.string().trim().toLowerCase().email().max(CONTACT_LIMITS.email).refine(v => !hasHeaderBreak(v)),
  subject: z.string().trim().max(CONTACT_LIMITS.subject).refine(v => !hasHeaderBreak(v)),
  message: z.string().trim().min(1).max(CONTACT_LIMITS.message),
  pageUrl: z.string().url().max(CONTACT_LIMITS.pageUrl).refine(v => {
    const url = new URL(v);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
  }),
  trap: z.string().max(200).default(""),
});
const response = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return response({ error: "METHOD_NOT_ALLOWED" }, 405);
  try {
    const raw = await req.text();
    if (raw.length > 16000) return response({ error: "INVALID_INPUT" }, 400);
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return response({ error: "INVALID_INPUT" }, 400);
    const data = parsed.data;
    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!apiKey || !url || !serviceKey) return response({ error: "SERVICE_UNAVAILABLE" }, 503);
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(apiKey), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const digest = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
    const ipHash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    const spam = isContactSpam(data.trap);
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: rows, error } = await admin.rpc("store_contact_submission", {
      p_id: data.id, p_name: data.name, p_email: data.email, p_subject: data.subject,
      p_message: data.message, p_page_url: data.pageUrl, p_ip_hash: ipHash, p_is_spam: spam,
    });
    if (error) {
      if (error.message.includes("CONTACT_RATE_LIMIT")) return response({ error: "RATE_LIMIT" }, 429);
      if (error.message.includes("CONTACT_ID_CONFLICT")) return response({ error: "INVALID_INPUT" }, 400);
      console.error("Contact storage failed", { code: error.code });
      return response({ error: "SAVE_FAILED" }, 503);
    }
    const submission = rows?.[0];
    if (!submission) return response({ error: "SAVE_FAILED" }, 503);
    if (spam || submission.already_notified) return response({ ok: true, saved: true });
    const result = await notifyOwner({
      subject: "Novo contato: O Verme Passeia",
      text: `Nome: ${data.name}\nEmail: ${data.email}\nAssunto: ${data.subject || "Não informado"}\n\n${data.message}\n\nData: ${submission.submitted_at}\nPágina: ${data.pageUrl}`,
      replyTo: data.email,
    }, { apiKey, idempotencyKey: `contact-${submission.submission_id}` });
    // This project's tools have no email log listing. Log only the SDK delivery result, never contact data.
    console.log("owner notification", JSON.stringify(result));
    if (result.sent) {
      const { error: updateError } = await admin.from("contact_submissions")
        .update({ notification_sent: true }).eq("id", submission.submission_id);
      if (updateError) console.error("Contact notification status failed", { code: updateError.code });
    }
    return response({ ok: true, saved: true, notified: result.sent });
  } catch (error) {
    if (error instanceof SyntaxError) return response({ error: "INVALID_INPUT" }, 400);
    console.error("Contact request failed");
    return response({ error: "SERVICE_UNAVAILABLE" }, 503);
  }
});