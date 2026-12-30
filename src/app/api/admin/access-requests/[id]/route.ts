import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { createClient as createServerClient } from '@/lib/supabase-server';
import { isAdministrator } from '@/lib/admin-config';
import {
  generateSecureToken,
  generateTemporaryPassword,
  storeTemporaryCredentials
} from '@/lib/secure-credentials';
import {
  sendApprovalEmail,
  sendDeclineEmail,
  sendResendInvitationEmail
} from '@/lib/email-service';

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

async function verifyAdminAuth() {
  const supabase = await createServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user || !user.email || !isAdministrator(user.email)) {
    return { authorized: false, user: null };
  }

  return { authorized: true, user };
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { authorized, user } = await verifyAdminAuth();
    if (!authorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { action, status, adminPassword } = body;

    if (!id) {
      return NextResponse.json({ error: 'Request ID required' }, { status: 400 });
    }

    const supabase = getServiceRoleClient();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://veratis-tech.vercel.app';

    // Get current request
    const { data: currentRequest, error: fetchError } = await supabase
      .from('access_requests')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError || !currentRequest) {
      return NextResponse.json({ error: 'Access request not found' }, { status: 404 });
    }

    // Validate action
    if (action === 'accept' || action === 'accept_with_password') {
      if (currentRequest.status !== 'pending') {
        return NextResponse.json({
          error: `Cannot accept request with status: ${currentRequest.status}`
        }, { status: 400 });
      }

      // Check if user already exists in Supabase Auth
      const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers();

      if (listError) {
        console.error('[ADMIN_API] Error listing users:', listError);
        return NextResponse.json({ error: 'Failed to check existing accounts' }, { status: 500 });
      }

      const existingUser = existingUsers.users.find(u => u.email === currentRequest.email);

      if (existingUser) {
        // User already exists - just update request status
        const { data: updatedRequest, error: updateError } = await supabase
          .from('access_requests')
          .update({
            status: 'accepted',
            reviewed_at: new Date().toISOString(),
          })
          .eq('id', id)
          .select()
          .single();

        if (updateError) {
          console.error('[ADMIN_API] Error updating request:', JSON.stringify(updateError, null, 2));
          return NextResponse.json({ error: `Failed to update request status: ${updateError.message}`, details: updateError }, { status: 500 });
        }

        return NextResponse.json({
          request: updatedRequest,
          message: 'Request accepted. User already has an account.'
        });
      }

      let userPassword: string;
      let userCreated = false;
      let createUserData: { user: { id: string } | null } | null = null;

      if (action === 'accept_with_password') {
        // Admin provides or we generate a password
        userPassword = adminPassword || generateTemporaryPassword();

        // Create user with password
        const createResult = await supabase.auth.admin.createUser({
          email: currentRequest.email,
          password: userPassword,
          email_confirm: true,
          user_metadata: {
            full_name: currentRequest.full_name,
            company_name: currentRequest.company_name,
          },
        });

        if (createResult.error) {
          console.error('[ADMIN_API] Error creating user:', JSON.stringify(createResult.error, null, 2));
          return NextResponse.json({ error: `Failed to create user: ${createResult.error.message}`, details: createResult.error }, { status: 500 });
        }

        createUserData = createResult.data;
        userCreated = true;
        console.log('[ADMIN_API] User created for:', currentRequest.email);
      } else {
        // Standard invitation flow
        const { data: inviteData, error: inviteError } = await supabase.auth.admin.inviteUserByEmail(
          currentRequest.email,
          {
            redirectTo: `${siteUrl}/login`,
            data: {
              full_name: currentRequest.full_name,
              company_name: currentRequest.company_name,
            },
          }
        );

        if (inviteError) {
          console.error('[ADMIN_API] Error inviting user:', JSON.stringify(inviteError, null, 2));
          return NextResponse.json({ error: `Failed to send invitation: ${inviteError.message}`, details: inviteError }, { status: 500 });
        }

        // Update request status
        const { data: updatedRequest, error: updateError } = await supabase
          .from('access_requests')
          .update({
            status: 'accepted',
            reviewed_at: new Date().toISOString(),
          })
          .eq('id', id)
          .select()
          .single();

        if (updateError) {
          console.error('[ADMIN_API] Error updating request after invite:', JSON.stringify(updateError, null, 2));
          return NextResponse.json({ error: `Invitation sent but failed to update request status: ${updateError.message}`, details: updateError }, { status: 500 });
        }

        return NextResponse.json({
          request: updatedRequest,
          message: 'Request accepted and invitation sent.',
          invitation: inviteData,
        });
      }

      // If we created user with password, store credentials securely and send email
      if (userCreated) {
        const { data: updatedRequest, error: updateError } = await supabase
          .from('access_requests')
          .update({
            status: 'accepted',
            reviewed_at: new Date().toISOString(),
          })
          .eq('id', id)
          .select()
          .single();

        if (updateError) {
          console.error('[ADMIN_API] Error updating request after create:', JSON.stringify(updateError, null, 2));
          // Try to clean up the created user
          await supabase.auth.admin.deleteUser(createUserData?.user?.id || '');
          return NextResponse.json({ error: `Failed to update request status: ${updateError.message}`, details: updateError }, { status: 500 });
        }

        // Store temporary credentials securely and generate retrieval token
        let token: string;
        let expiresAt: string;
        try {
          const creds = await storeTemporaryCredentials(
            currentRequest.email,
            currentRequest.full_name,
            userPassword,
            24 // 24 hours
          );
          token = creds.token;
          expiresAt = creds.expiresAt;
        } catch (credError) {
          console.error('[ADMIN_API] Failed to store credentials:', credError);
          // Clean up user
          await supabase.auth.admin.deleteUser(createUserData?.user?.id || '');
          return NextResponse.json({ error: 'Failed to store credentials securely' }, { status: 500 });
        }

        // Send approval email with secure credential retrieval link
        const emailResult = await sendApprovalEmail(
          currentRequest.email,
          currentRequest.full_name,
          token,
          siteUrl
        );

        if (!emailResult.success) {
          console.warn('[ADMIN_API] Failed to send approval email:', emailResult.error);
          // Don't fail the request - credentials are stored and can be retrieved manually
        }

        return NextResponse.json({
          request: updatedRequest,
          message: 'Request accepted. User account created with temporary password. Secure credential email sent.',
          passwordProvided: true,
          emailSent: emailResult.success,
          credentialsExpireAt: expiresAt,
        });
      }

    } else if (action === 'decline') {
      if (currentRequest.status !== 'pending') {
        return NextResponse.json({
          error: `Cannot decline request with status: ${currentRequest.status}`
        }, { status: 400 });
      }

      const { data: updatedRequest, error: updateError } = await supabase
        .from('access_requests')
        .update({
          status: 'declined',
          reviewed_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (updateError) {
        console.error('[ADMIN_API] Error declining request:', JSON.stringify(updateError, null, 2));
        return NextResponse.json({ error: `Failed to decline request: ${updateError.message}`, details: updateError }, { status: 500 });
      }

      // Send decline notification email
      const declineEmailResult = await sendDeclineEmail(
        currentRequest.email,
        currentRequest.full_name
      );

      if (!declineEmailResult.success) {
        console.warn('[ADMIN_API] Failed to send decline email:', declineEmailResult.error);
      }

      return NextResponse.json({
        request: updatedRequest,
        message: 'Request declined.',
        declineEmailSent: declineEmailResult.success
      });

    } else if (action === 'resend_invitation') {
      if (currentRequest.status !== 'accepted') {
        return NextResponse.json({
          error: `Can only resend invitation for accepted requests. Current status: ${currentRequest.status}`
        }, { status: 400 });
      }

      // Check if user exists
      const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers();

      if (listError) {
        console.error('[ADMIN_API] Error listing users:', listError);
        return NextResponse.json({ error: 'Failed to check existing accounts' }, { status: 500 });
      }

      const existingUser = existingUsers.users.find(u => u.email === currentRequest.email);

      if (!existingUser) {
        // Re-invite
        const { data: inviteData, error: inviteError } = await supabase.auth.admin.inviteUserByEmail(
          currentRequest.email,
          {
            redirectTo: `${siteUrl}/login`,
            data: {
              full_name: currentRequest.full_name,
              company_name: currentRequest.company_name,
            },
          }
        );

        if (inviteError) {
          console.error('[ADMIN_API] Error re-inviting user:', JSON.stringify(inviteError, null, 2));
          return NextResponse.json({ error: `Failed to resend invitation: ${inviteError.message}`, details: inviteError }, { status: 500 });
        }

        // Send resend invitation email
        const resendEmailResult = await sendResendInvitationEmail(
          currentRequest.email,
          currentRequest.full_name,
          '', // No retrieval token needed for re-invite
          siteUrl
        );

        if (!resendEmailResult.success) {
          console.warn('[ADMIN_API] Failed to send resend invitation email:', resendEmailResult.error);
        }

        return NextResponse.json({
          message: 'Invitation resent.',
          invitation: inviteData,
          emailSent: resendEmailResult.success
        });
      } else {
        // User exists - send magic link
        const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({
          type: 'magiclink',
          email: currentRequest.email,
        });

        if (linkError) {
          console.error('[ADMIN_API] Error generating magic link:', JSON.stringify(linkError, null, 2));
          return NextResponse.json({ error: `Failed to generate login link: ${linkError.message}`, details: linkError }, { status: 500 });
        }

        // Send resend invitation email with magic link
        const resendEmailResult = await sendResendInvitationEmail(
          currentRequest.email,
          currentRequest.full_name,
          '',
          siteUrl
        );

        if (!resendEmailResult.success) {
          console.warn('[ADMIN_API] Failed to send resend invitation email:', resendEmailResult.error);
        }

        return NextResponse.json({
          message: 'User already has an account. Magic link generated for direct login.',
          magicLink: linkData?.properties?.action_link,
          emailSent: resendEmailResult.success
        });
      }

    } else if (action === 'update_status' && status) {
      // Generic status update
      const validStatuses = ['pending', 'accepted', 'declined'];
      if (!validStatuses.includes(status)) {
        return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
      }

      const { data: updatedRequest, error: updateError } = await supabase
        .from('access_requests')
        .update({
          status,
          reviewed_at: status !== 'pending' ? new Date().toISOString() : null,
        })
        .eq('id', id)
        .select()
        .single();

      if (updateError) {
        console.error('[ADMIN_API] Error updating status:', JSON.stringify(updateError, null, 2));
        return NextResponse.json({ error: `Failed to update status: ${updateError.message}`, details: updateError }, { status: 500 });
      }

      return NextResponse.json({ request: updatedRequest });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });

  } catch (err) {
    console.error('[ADMIN_API] Unexpected error:', err instanceof Error ? err.stack : JSON.stringify(err, null, 2));
    return NextResponse.json({
      error: 'Internal server error',
      details: err instanceof Error ? err.message : String(err)
    }, { status: 500 });
  }
}