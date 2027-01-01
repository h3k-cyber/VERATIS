import { createClient } from '@supabase/supabase-js';

/**
 * Secure Credential Management System
 *
 * This module handles:
 * - Generating secure, expiring, single-use tokens for credential retrieval
 * - Validating and consuming tokens
 * - Never logging or exposing plaintext passwords
 */

interface CredentialRecord {
  id: string;
  email: string;
  full_name: string;
  temporary_password_encrypted: string; // encrypted password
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
 * Get the encryption key from environment
 * Must be 32 bytes (256 bits) for AES-256-GCM
 */
function getEncryptionKey(): ArrayBuffer {
  const keyHex = process.env.CREDENTIAL_ENCRYPTION_KEY;
  if (!keyHex) {
    throw new Error('CREDENTIAL_ENCRYPTION_KEY environment variable is required');
  }
  if (keyHex.length !== 64) {
    throw new Error('CREDENTIAL_ENCRYPTION_KEY must be 64 hex characters (32 bytes)');
  }
  const key = new Uint8Array(32);
  for (let i = 0; i < 32; i++) {
    key[i] = parseInt(keyHex.substr(i * 2, 2), 16);
  }
  return key.buffer;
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
  for (let i = 0; i < required.length; i++) {
    password += required[i];
  }
  for (let i = password.length; i < 16; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

/**
 * Encrypt a password using AES-GCM
 */
async function encryptPassword(password: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    getEncryptionKey(),
    { name: 'AES-GCM' },
    false,
    ['encrypt']
  );

  // Generate random IV
  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);

  const encoder = new TextEncoder();
  const data = encoder.encode(password);

  // Encrypt the data - iv must be passed as ArrayBuffer
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv.buffer as ArrayBuffer },
    key,
    data
  );

  // Combine IV and encrypted data into base64
  const combined = new Uint8Array(iv.length + encrypted.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(encrypted), iv.length);
  return Buffer.from(combined).toString('base64');
}

/**
 * Decrypt a password using AES-GCM
 */
async function decryptPassword(encryptedBase64: string): Promise<string> {
  const combined = new Uint8Array(Buffer.from(encryptedBase64, 'base64'));
  const iv = combined.slice(0, 12);
  const encrypted = combined.slice(12);

  const key = await crypto.subtle.importKey(
    'raw',
    getEncryptionKey(),
    { name: 'AES-GCM' },
    false,
    ['decrypt']
  );

  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv.buffer as ArrayBuffer },
    key,
    encrypted
  );

  return new TextDecoder().decode(decrypted);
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
  const encryptedPassword = await encryptPassword(temporaryPassword);
  const token = generateSecureToken();
  const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000).toISOString();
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
  const { data: record, error: fetchError } = await supabase
    .from('temporary_credentials')
    .select('*')
    .eq('token', token)
    .single();
  if (fetchError || !record) {
    return { success: false, error: 'Invalid or expired credential link' };
  }
  if (record.consumed_at) {
    return { success: false, error: 'This credential link has already been used' };
  }
  if (new Date(record.token_expires_at) < new Date()) {
    return { success: false, error: 'This credential link has expired' };
  }
  const temporaryPassword = await decryptPassword(record.temporary_password_encrypted);
  const { error: updateError } = await supabase
    .from('temporary_credentials')
    .update({ consumed_at: new Date().toISOString() })
    .eq('token', token);
  if (updateError) {
    console.error('[SECURE_CREDS] Error consuming token:', updateError);
    return { success: false, error: 'Failed to process credential retrieval' };
  }
  return { success: true, email: record.email, fullName: record.full_name, temporaryPassword };
}