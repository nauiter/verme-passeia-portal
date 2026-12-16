import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "./contact";
import { CONTACT_RATE_WINDOW_MS, hasHeaderBreak, isContactSpam, reachedContactLimit } from "../../supabase/functions/_shared/contact-rules";

const expect = (actual: unknown) => ({ toBe: (expected: unknown) => assert.equal(actual, expected) });

const valid = { id: "75f3c97c-9d14-45c1-8ac4-7520b59b804c", name: "Nauiter", email: "reader@example.com", subject: "", message: "Uma mensagem", pageUrl: "https://overmepasseia.com.br/comunidade", trap: "" };
describe("contact validation", () => {
  test("requires name", () => expect(contactSchema.safeParse({ ...valid, name: " " }).success).toBe(false));
  test("requires valid email", () => expect(contactSchema.safeParse({ ...valid, email: "invalid" }).success).toBe(false));
  test("requires message", () => expect(contactSchema.safeParse({ ...valid, message: " " }).success).toBe(false));
  test("subject is optional", () => expect(contactSchema.safeParse(valid).success).toBe(true));
  for (const [field, limit] of [["name", 100], ["subject", 150], ["message", 2000]] as const) {
    test(`${field} accepts ${limit} characters`, () => expect(contactSchema.safeParse({ ...valid, [field]: "a".repeat(limit) }).success).toBe(true));
    test(`${field} rejects more than ${limit} characters`, () => expect(contactSchema.safeParse({ ...valid, [field]: "a".repeat(limit + 1) }).success).toBe(false));
  }
  test("rejects header injection", () => expect(contactSchema.safeParse({ ...valid, subject: "Hello\r\nBcc: other@example.com" }).success).toBe(false));
  test("allows multiline message body", () => expect(contactSchema.safeParse({ ...valid, message: "Primeira linha\nOutra linha" }).success).toBe(true));
  test("normalizes email", () => expect(contactSchema.parse({ ...valid, email: " READER@EXAMPLE.COM " }).email).toBe("reader@example.com"));
  test("rejects credential-bearing URL", () => expect(contactSchema.safeParse({ ...valid, pageUrl: "https://user:password@example.com" }).success).toBe(false));
  test("rejects non-http URL", () => expect(contactSchema.safeParse({ ...valid, pageUrl: "javascript:alert(1)" }).success).toBe(false));
  test("requires UUID for idempotency", () => expect(contactSchema.safeParse({ ...valid, id: "invalid" }).success).toBe(false));
});
describe("contact abuse rules", () => {
  test("empty honeypot is not spam", () => expect(isContactSpam(" ")).toBe(false));
  test("filled honeypot is spam", () => expect(isContactSpam("bot")).toBe(true));
  test("email rate limit is 3 per hour", () => { expect(reachedContactLimit(2, 0)).toBe(false); expect(reachedContactLimit(3, 0)).toBe(true); });
  test("connection rate limit is 10 per hour", () => { expect(reachedContactLimit(0, 9)).toBe(false); expect(reachedContactLimit(0, 10)).toBe(true); });
  test("rate window is one hour", () => expect(CONTACT_RATE_WINDOW_MS).toBe(3600000));
  test("detects null bytes in headers", () => expect(hasHeaderBreak("Name\u0000")).toBe(true));
});