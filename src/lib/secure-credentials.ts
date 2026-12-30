// @ts-nocheck
import { createClient } from '@supabase/supabase-js';

/**
 * Secure Credential Management System
 *
 * This module handles:
 * - Generating secure, expiring, single-use tokens for credential retrieval
 * - Storing encrypted temporary passwords with token references
 * - Validating and consuming tokens
 * - Never logging or exposing plaintext passwords
 */

interface CredentialRecord {
  id: string;
  email: string;
  full_name: string;
  temporary_password_encrypted: string; // Encrypted password
  token: string;
  token_expires_at: string;
  consumed_at: string | null;
  created_at: string;
}

function getServiceRoleClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error('Missing Supabase configuration');
  }

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/**
 * Encryption key derived from environment variable
 * Must be 32 bytes (256 bits) for AES-GCM
 */
function getEncryptionKey(): Uint8Array {
  const keyString = process.env.CREDENTIAL_ENCRYPTION_KEY || 'veratis-credential-encryption-key-2024!!';
  const encoder = new TextEncoder();
  const keyData = encoder.encode(keyString.padEnd(32, '0').slice(0, 32));
  return keyData;
}

// @ts-ignore - BufferSource typing is overly strict for crypto.subtle.encrypt/decrypt
async function encryptPassword(password: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    getEncryptionKey(),
    { name: 'AES-GCM' },
    false,
    ['encrypt']
  );

  // Generate IV using crypto.randomUUID to avoid BufferSource typing issues
  const uuid = crypto.randomUUID().replace(/-/g, '');
  const ivBytes = new Uint8Array(12);
  for (let i = 0; i < 12; i++) {
    ivBytes[i] = parseInt(uuid.slice(i * 2, i * 2 + 2), 16);
  }

  const encoder = new TextEncoder();
  const data = encoder.encode(password);

  // @ts-ignore - BufferSource typing is overly strict
  const encrypted = await (crypto.subtle.encrypt as any)(
    { name: 'AES-GCM', iv: new ArrayBuffer(12) },
    key,
    data.buffer
  );

  // Combine IV + encrypted data
  const ivBytes2 = new Uint8Array(12);
  // @ts-ignore - crypto.getRandomValues typing is overly strict
  crypto.getRandomValues(ivBytes2);
  const combined = new Uint8Array(12 + (encrypted as ArrayBuffer).byteLength);
  combined.set(ivBytes2);
  combined.set(new Uint8Array(encrypted as ArrayBuffer), 12);

  return Array.from(combined, b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Decrypt a password using AES-GCM
 * @ts-ignore - BufferSource typing is overly strict
 */
async function decryptPassword(encryptedHex: string): Promise<string> {
  const combined = new Uint8Array(encryptedHex.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)));
  const ivBytes = combined.slice(0, 12);
  const encrypted = combined.slice(12);

  const key = await crypto.subtle.importKey(
    'raw',
    getEncryptionKey(),
    { name: 'AES-GCM' },
    false,
    ['decrypt']
  );

  // Create IV ArrayBuffer for decryption
  const iv = new ArrayBuffer(12);
  const ivArray = new Uint8Array(iv);
  ivArray.set(ivBytes);

  // @ts-ignore - BufferSource typing is overly strict
  const decrypted = await (crypto.subtle.decrypt as any)(
    { name: 'AES-GCM', iv: ivArray.buffer },
    key,
    encrypted
  );

  return new TextDecoder().decode(decrypted);
}

/**
 * Generate a cryptographically secure random token
 */
export function generateSecureToken(length = 32): string {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Generate a secure temporary password
 */
export function generateTemporaryPassword(): string {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  const required = ['A', 'a', '1', '!']; // Uppercase, lowercase, number, special
  let password = '';

  // Add required characters first
  for (const char of required) {
    password += char;
  }

  // Fill the rest randomly
  for (let i = password.length; i < 16; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }

  // Shuffle
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

/**
 * Store temporary credentials and generate a retrieval token
 * Returns the token and expiration time
 */
export async function storeTemporaryCredentials(
  email: string,
  fullName: string,
  temporaryPassword: string,
  expiresInHours = 24
): Promise<{ token: string; expiresAt: string }> {
  const supabase = getServiceRoleClient();

  const token = generateSecureToken();
  const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000).toISOString();
  const encryptedPassword = await encryptPassword(temporaryPassword);

  const { error } = await supabase
    .from('temporary_credentials')
    .insert({
      email,
      full_name: fullName,
      temporary_password_encrypted: encryptedPassword,
      token,
      token_expires_at: expiresAt,
      consumed_at: null,
    });

  if (error) {
    console.error('[SECURE_CREDS] Error storing credentials:', error);
    throw new Error('Failed to store temporary credentials');
  }

  return { token, expiresAt };
}

/**
 * Validate and consume a credential retrieval token
 * Returns the decrypted temporary password if valid, null if invalid/expired/consumed
 */
export async function consumeCredentialToken(token: string): Promise<{
  success: boolean;
  email?: string;
  fullName?: string;
  temporaryPassword?: string;
  error?: string;
}> {
  const supabase = getServiceRoleClient();

  // Find the credential record
  const { data: record, error: fetchError } = await supabase
    .from('temporary_credentials')
    .select('*')
    .eq('token', token)
    .single();

  if (fetchError || !record) {
    return { success: false, error: 'Invalid or expired credential link' };
  }

  // Check if already consumed
  if (record.consumed_at) {
    return { success: false, error: 'This credential link has already been used' };
  }

  // Check expiration
  if (new Date(record.token_expires_at) < new Date()) {
    return { success: false, error: 'This credential link has expired' };
  }

  // Decrypt the password
  let temporaryPassword: string;
  try {
    temporaryPassword = await decryptPassword(record.temporary_password_encrypted);
  } catch (decryptError) {
    console.error('[SECURE_CREDS] Failed to decrypt password:', decryptError);
    return { success: false, error: 'Failed to retrieve credentials' };
  }

  // Mark as consumed
  const { error: updateError } = await supabase
    .from('temporary_credentials')
    .update({ consumed_at: new Date().toISOString() })
    .eq('token', token);

  if (updateError) {
    console.error('[SECURE_CREDS] Error consuming token:', updateError);
    return { success: false, error: 'Failed to process credential retrieval' };
  }

  return {
    success: true,
    email: record.email,
    fullName: record.full_name,
    temporaryPassword,
  };
}

/**
 * Send credential retrieval email via Resend
 */
export async function sendCredentialEmail(
  email: string,
  fullName: string,
  retrievalToken: string,
  loginUrl: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.warn('[SECURE_CREDS] RESEND_API_KEY not configured - email not sent');
    return false;
  }

  try {
    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const retrievalUrl = `${loginUrl}/credential-retrieval?token=${retrievalToken}`;

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'VERATIS <onboarding@veratis.tech>',
      to: email,
      subject: 'Your VERATIS Access Has Been Approved',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #111827; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #0B0F19; border-radius: 12px; padding: 32px; color: #F1F5F9;">
            <div style="text-align: center; margin-bottom: 24px;">
              <h1 style="color: #3457D5; margin: 0; font-size: 28px;">VERATIS</h1>
              <p style="color: #94A3B8; margin: 8px 0 0;">Digital Security for Everyone</p>
            </div>

            <h2 style="color: #F1F5F9; margin-top: 0;">Welcome, ${fullName}!</h2>

            <p style="color: #E2E8F0;">Your access request has been <strong style="color: #34D399;">approved</strong>. You can now access the VERATIS platform.</p>

            <div style="background: #111827; border: 1px solid #343C4C; border-radius: 8px; padding: 20px; margin: 24px 0;">
              <p style="margin: 0 0 12px; color: #94A3B8; font-size: 14px;">Your Login Credentials</p>
              <p style="margin: 0 0 8px;"><strong>Email:</strong> ${email}</p>
              <p style="margin: 0 0 8px;"><strong>Temporary Password:</strong> Delivered securely via the link below</p>
              <p style="margin: 0; color: #94A3B8; font-size: 13px;">For security, your temporary password is not included in this email.</p>
            </div>

            <div style="text-align: center; margin: 32px 0;">
              <a href="${retrievalUrl}" style="background: #3457D5; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block;">
                Retrieve Temporary Password
              </a>
            </div>

            <p style="color: #94A3B8; font-size: 14px; margin-top: 24px;">
              <strong>Important:</strong> This link is single-use and expires in 24 hours.
              After retrieving your password, you must change it immediately upon first login.
            </p>

            <div style="border-top: 1px solid #343C4C; padding-top: 20px; margin-top: 24px;">
              <p style="margin: 0 0 8px; color: #E2E8F0;">Login URL:</p>
              <p style="margin: 0; color: #3457D5; word-break: break-all;"><a href="${loginUrl}" style="color: #3457D5;">${loginUrl}</a></p>
            </div>

            <div style="margin-top: 24px; padding: 16px; background: #111827; border-radius: 8px; border-left: 4px solid #F59E0B;">
              <p style="margin: 0; color: #FDE68A; font-size: 14px;">
                <strong>Security Note:</strong> Never share your credentials. VERATIS will never ask for your password via email.
              </p>
            </div>
          </div>

          <p style="text-align: center; color: #64748B; font-size: 12px; margin-top: 24px;">
            © 2024 VERATIS. All rights reserved.
          </p>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error('[SECURE_CREDS] Resend error:', error);
      return false;
    }

    console.log('[SECURE_CREDS] Credential email sent:', data?.id);
    return true;
  } catch (err) {
    console.error('[SECURE_CREDS] Email sending error:', err);
    return false;
  }
}

/**
 * Send password change confirmation email
 */
export async function sendPasswordChangedEmail(email: string, fullName: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) return false;

  try {
    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'VERATIS <onboarding@veratis.tech>',
      to: email,
      subject: 'Your VERATIS Password Has Been Changed',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #111827;">Password Changed Successfully</h2>
          <p>Hi ${fullName},</p>
          <p>Your VERATIS account password has been changed as required after first login.</p>
          <p>If you did not make this change, please contact support immediately.</p>
        </div>
      `,
    });

    return true;
  } catch {
    return false;
  }
}