export const CONTACT_LIMITS = { name: 100, email: 255, subject: 150, message: 2000, pageUrl: 2048 } as const;
export const CONTACT_EMAIL_RATE_LIMIT = 3;
export const CONTACT_IP_RATE_LIMIT = 10;
export const CONTACT_RATE_WINDOW_MS = 60 * 60 * 1000;
export const hasHeaderBreak = (value: string) => /[\r\n\u0000]/.test(value);
export const isContactSpam = (trap: string) => trap.trim().length > 0;
export const reachedContactLimit = (emailCount: number, ipCount: number) =>
  emailCount >= CONTACT_EMAIL_RATE_LIMIT || ipCount >= CONTACT_IP_RATE_LIMIT;