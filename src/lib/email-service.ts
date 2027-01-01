import nodemailer from 'nodemailer';

/**
 * Gmail SMTP Email Service using Nodemailer
 * Server-side only - never exposed to client
 */

interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromName: string;
}

function getEmailConfig(): EmailConfig {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const secure = process.env.SMTP_SECURE === 'true';
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const fromName = process.env.SMTP_FROM_NAME || 'VERATIS';

  if (!host || !user || !pass) {
    throw new Error('Missing SMTP configuration. Please set SMTP_HOST, SMTP_USER, SMTP_PASS');
  }

  return { host, port, secure, user, pass, fromName };
}

function createTransporter() {
  const config = getEmailConfig();

  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    tls: {
      // Accept self-signed certificates if needed
      rejectUnauthorized: config.secure,
    },
  });
}

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(options: SendEmailOptions): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    const config = getEmailConfig();
    const transporter = createTransporter();

    // Verify connection
    await transporter.verify();

    const from = `${config.fromName} <${config.user}>`;

    const info = await transporter.sendMail({
      from,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text || options.html.replace(/<[^>]*>/g, ''), // Strip HTML for text version
    });

    console.log('[EMAIL_SERVICE] Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('[EMAIL_SERVICE] Failed to send email:', errorMessage);
    return { success: false, error: errorMessage };
  }
}

/**
 * Send approval email with secure credential retrieval link
 */
export async function sendApprovalEmail(
  email: string,
  fullName: string,
  retrievalToken: string,
  loginUrl: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const retrievalUrl = `${process.env.NEXT_PUBLIC_SITE_URL || loginUrl}/credential-retrieval?token=${retrievalToken}`;

  const html = `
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
          <a href="${process.env.NEXT_PUBLIC_SITE_URL || loginUrl || 'https://veratis-tech.vercel.app'}/credential-retrieval?token=${retrievalToken}" style="background: #3457D5; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block;">
            Retrieve Temporary Password
          </a>
        </div>

        <p style="color: #94A3B8; font-size: 14px; margin-top: 24px;">
          <strong>Important:</strong> This link is single-use and expires in 24 hours.
          After retrieving your password, you must change it immediately upon first login.
        </p>

        <div style="border-top: 1px solid #343C4C; padding-top: 20px; margin-top: 24px;">
          <p style="margin: 0 0 8px; color: #E2E8F0;">Login URL:</p>
          <p style="margin: 0; color: #3457D5; word-break: break-all;"><a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://veratis-tech.vercel.app'}" style="color: #3457D5;">${process.env.NEXT_PUBLIC_SITE_URL || 'https://veratis-tech.vercel.app'}</a></p>
        </div>

        <div style="margin-top: 24px; padding: 16px; background: #111827; border-radius: 8px; border-left: 4px solid #F59E0B;">
          <p style="margin: 0; color: #FDE68A; font-size: 14px;">
            <strong>Security Note:</strong> Never share your credentials. VERATIS will never ask for your password via email.
          </p>
        </div>
      </div>

      <p style="text-align: center; color: #64748B; font-size: 12px; margin-top: 24px;">
        © ${new Date().getFullYear()} VERATIS. All rights reserved.
      </p>
    </body>
    </html>
  `;

  const text = `
    Welcome to VERATIS, ${fullName}!

    Your access request has been approved. You can now access the VERATIS platform.

    Your Login Credentials:
    Email: ${email}
    Temporary Password: Delivered securely via the link below

    Retrieve your temporary password: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://veratis-tech.vercel.app'}/credential-retrieval?token=${retrievalToken}

    Important: This link is single-use and expires in 24 hours.
    After retrieving your password, you must change it immediately upon first login.

    Login URL: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://veratis-tech.vercel.app'}

    Security Note: Never share your credentials. VERATIS will never ask for your password via email.

    © ${new Date().getFullYear()} VERATIS. All rights reserved.
  `;

  return sendEmail({
    to: email,
    subject: 'Your VERATIS Access Has Been Approved',
    html,
    text,
  });
}

/**
 * Send decline notification email
 */
export async function sendDeclineEmail(
  email: string,
  fullName: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const html = `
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

        <h2 style="color: #F1F5F9; margin-top: 0;">Hello, ${fullName}</h2>

        <p style="color: #E2E8F0;">Thank you for your interest in VERATIS. After careful review, we regret to inform you that your access request has not been approved at this time.</p>

        <div style="background: #111827; border: 1px solid #343C4C; border-radius: 8px; padding: 20px; margin: 24px 0;">
          <p style="margin: 0 0 12px; color: #94A3B8; font-size: 14px;">Request Status: <strong style="color: #EF4444;">Declined</strong></p>
          <p style="margin: 0; color: #94A3B8; font-size: 13px;">If you believe this decision was made in error or would like to reapply in the future, please contact our support team.</p>
        </div>

        <div style="margin-top: 24px; padding: 16px; background: #111827; border-radius: 8px; border-left: 4px solid #F59E0B;">
          <p style="margin: 0; color: #FDE68A; font-size: 14px;">
            <strong>Note:</strong> This decision is based on our current capacity and requirements. You may submit a new request in the future.
          </p>
        </div>
      </div>

      <p style="text-align: center; color: #64748B; font-size: 12px; margin-top: 24px;">
        © ${new Date().getFullYear()} VERATIS. All rights reserved.
      </p>
    </body>
    </html>
  `;

  const text = `
    Hello ${fullName},

    Thank you for your interest in VERATIS. After careful review, we regret to inform you that your access request has been declined at this time.

    Request Status: Declined

    If you believe this decision was made in error or would like to reapply in the future, please contact our support team.

    © ${new Date().getFullYear()} VERATIS. All rights reserved.
  `;

  return sendEmail({
    to: email,
    subject: 'Your VERATIS Access Request Update',
    html,
    text,
  });
}

/**
 * Send re-approval/resend invitation email
 * If retrievalToken is empty/blank, sends a magic link login email instead
 */
export async function sendResendInvitationEmail(
  email: string,
  fullName: string,
  retrievalToken: string,
  loginUrl: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  // If no retrieval token, send a magic link login email instead
  if (!retrievalToken || retrievalToken.trim() === '') {
    return sendMagicLinkEmail(email, fullName, loginUrl);
  }
  return sendApprovalEmail(email, fullName, retrievalToken, loginUrl);
}

/**
 * Send magic link login email for existing users
 */
async function sendMagicLinkEmail(
  email: string,
  fullName: string,
  loginUrl: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const magicLink = `${loginUrl}/login?email=${encodeURIComponent(email)}`;

  const html = `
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

        <h2 style="color: #F1F5F9; margin-top: 0;">Welcome back, ${fullName}!</h2>

        <p style="color: #E2E8F0;">You already have a VERATIS account. Use the button below to sign in securely.</p>

        <div style="text-align: center; margin: 32px 0;">
          <a href="${magicLink}" style="background: #3457D5; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block;">
            Sign In to VERATIS
          </a>
        </div>

        <p style="color: #94A3B8; font-size: 14px; margin-top: 24px;">
          <strong>Important:</strong> This link will sign you in directly without a password.
          For security, this link expires in 24 hours and can only be used once.
        </p>

        <div style="border-top: 1px solid #343C4C; padding-top: 20px; margin-top: 24px;">
          <p style="margin: 0 0 8px; color: #E2E8F0;">Login URL:</p>
          <p style="margin: 0; color: #3457D5; word-break: break-all;"><a href="${loginUrl}" style="color: #3457D5;">${loginUrl}</a></p>
        </div>

        <div style="margin-top: 24px; padding: 16px; background: #111827; border-radius: 8px; border-left: 4px solid #F59E0B;">
          <p style="margin: 0; color: #FDE68A; font-size: 14px;">
            <strong>Security Note:</strong> Never share this login link. VERATIS will never ask for your password via email.
          </p>
        </div>
      </div>

      <p style="text-align: center; color: #64748B; font-size: 12px; margin-top: 24px;">
        © ${new Date().getFullYear()} VERATIS. All rights reserved.
      </p>
    </body>
    </html>
  `;

  const text = `
    Welcome back to VERATIS, ${fullName}!

    You already have a VERATIS account. Use the link below to sign in securely.

    Sign in: ${magicLink}

    Important: This link will sign you in directly without a password.
    For security, this link expires in 24 hours and can only be used once.

    Login URL: ${loginUrl}

    Security Note: Never share this login link. VERATIS will never ask for your password via email.

    © ${new Date().getFullYear()} VERATIS. All rights reserved.
  `;

  return sendEmail({
    to: email,
    subject: 'Sign In to Your VERATIS Account',
    html,
    text,
  });
}

/**
 * Send password change confirmation email
 */
export async function sendPasswordChangedEmail(email: string, fullName: string): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const html = `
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

        <h2 style="color: #F1F5F9; margin-top: 0;">Password Changed Successfully</h2>

        <p style="color: #E2E8F0;">Hi ${fullName},</p>
        <p style="color: #E2E8F0;">Your VERATIS account password has been changed as required after first login.</p>
        <p style="color: #E2E8F0;">If you did not make this change, please contact support immediately.</p>

        <div style="margin-top: 24px; padding: 16px; background: #111827; border-radius: 8px; border-left: 4px solid #34D399;">
          <p style="margin: 0; color: #34D399; font-size: 14px;">
            <strong>Security Note:</strong> Your password has been updated. Keep your new password secure.
          </p>
        </div>
      </div>

      <p style="text-align: center; color: #64748B; font-size: 12px; margin-top: 24px;">
        © ${new Date().getFullYear()} VERATIS. All rights reserved.
      </p>
    </body>
    </html>
  `;

  const text = `
    Password Changed Successfully

    Hi ${fullName},

    Your VERATIS account password has been changed as required after first login.

    If you did not make this change, please contact support immediately.

    © ${new Date().getFullYear()} VERATIS. All rights reserved.
  `;

  return sendEmail({
    to: email,
    subject: 'Your VERATIS Password Has Been Changed',
    html,
    text,
  });
}