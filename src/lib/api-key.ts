/**
 * Demo API key helpers. Keys are clearly marked "demo" and are random strings,
 * they don't grant access to anything (brief: demo keys must not contain real/sensitive data).
 */
export const KEY_PREFIX = "avr_demo_";
const ALPHABET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function generateSecret(length = 32): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = "";
  for (const b of bytes) out += ALPHABET[b % ALPHABET.length];
  return KEY_PREFIX + out;
}

/** e.g. "avr_demo_••••••••••••7Qx2" — never reveals more than the last 4 characters. */
export function maskKey(prefix: string, last4: string): string {
  return `${prefix}${"•".repeat(12)}${last4}`;
}
