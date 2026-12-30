/**
 * Admin configuration for VERATIS.
 * This is an additive, server-side-only allowlist.
 */
export const ADMIN_EMAILS = [
  ...(process.env.ADMIN_EMAILS ? process.env.ADMIN_EMAILS.split(',') : []),
];

export function isAdministrator(email?: string | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email);
}
