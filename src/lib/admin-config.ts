/**
 * Admin configuration for VERATIS.
 * This is an additive, server-side-only allowlist.
 */
const rawAdminEmails = process.env.ADMIN_EMAILS ?? '';
export const ADMIN_EMAILS = rawAdminEmails
  .split(',')
  .map(e => e.trim().toLowerCase())
  .filter(Boolean);

export function isAdministrator(email?: string | null): boolean {
  if (!email) {
    console.log('[ADMIN_AUTH] No email provided');
    return false;
  }
  const normalizedEmail = email.trim().toLowerCase();
  const allowed = ADMIN_EMAILS.includes(normalizedEmail);
  console.log('[ADMIN_AUTH] Check:', {
    inputEmail: email,
    normalizedEmail,
    allowedEmails: ADMIN_EMAILS,
    allowed,
  });
  return allowed;
}
