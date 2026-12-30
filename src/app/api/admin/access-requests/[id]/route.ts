import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { createClient as createServerClient } from '@/lib/supabase-server';
import { isAdministrator } from '@/lib/admin-config';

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

function generatePassword(length = 12): string {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  // Ensure at least one of each required type
  password = 'A' + 'a' + '1' + '!' + password.slice(4);
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

async function sendApprovalEmail(email: string, fullName: string, password: string, siteUrl: string) {
  // In production, integrate with your email service (SendGrid, Resend, etc.)
  // For now, log the credentials - replace with actual email sending
  console.log('[ADMIN_API] ========================================');
  console.log('[ADMIN_API] ACCOUNT CREATED - SEND EMAIL TO:', email);
  console.log('[ADMIN_API] Name:', fullName);
  console.log('[ADMIN_API] Password:', password);
  console.log('[ADMIN_API] Login URL:', `${siteUrl}/login`);
  console.log('[ADMIN_API] ========================================');

  // TODO: Replace with actual email service integration
  // Example with fetch to email API:
  /*
  await fetch('https://api.emailservice.com/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer YOUR_KEY' },
    body: JSON.stringify({
      to: email,
      subject: 'Your VERATIS Account Has Been Approved',
      html: `
        <h2>Welcome to VERATIS, ${fullName}!</h2>
        <p>Your access request has been approved.</p>
        <p><strong>Your login credentials:</strong></p>
        <p>Email: ${email}</p>
        <p>Password: ${password}</p>
        <p><a href="${siteUrl}/login">Login here</a></p>
        <p>Please change your password after first login.</p>
      `
    })
  });
  */

  return true;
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
          console.error('[ADMIN_API] Error updating request:', updateError);
          return NextResponse.json({ error: 'Failed to update request status' }, { status: 500 });
        }

        return NextResponse.json({
          request: updatedRequest,
          message: 'Request accepted. User already has an account.'
        });
      }

      let userPassword: string;
      let userCreated = false;

      if (action === 'accept_with_password') {
        // Admin provides or we generate a password
        userPassword = adminPassword || generatePassword();

        // Create user with password
        const { data: createUserData, error: createError } = await supabase.auth.admin.createUser({
          email: currentRequest.email,
          password: userPassword,
          email_confirm: true,
          user_metadata: {
            full_name: currentRequest.full_name,
            company_name: currentRequest.company_name,
          },
        });

        if (createError) {
          console.error('[ADMIN_API] Error creating user:', createError);
          return NextResponse.json({ error: `Failed to create user: ${createError.message}` }, { status: 500 });
        }

        userCreated = true;
        console.log('[ADMIN_API] User created with password for:', currentRequest.email);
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
          console.error('[ADMIN_API] Error inviting user:', inviteError);
          return NextResponse.json({ error: `Failed to send invitation: ${inviteError.message}` }, { status: 500 });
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
          console.error('[ADMIN_API] Error updating request after invite:', updateError);
          return NextResponse.json({ error: 'Invitation sent but failed to update request status' }, { status: 500 });
        }

        return NextResponse.json({
          request: updatedRequest,
          message: 'Request accepted and invitation sent.',
          invitation: inviteData,
        });
      }

      // If we created user with password, update request status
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
          console.error('[ADMIN_API] Error updating request after create:', updateError);
          return NextResponse.json({ error: 'User created but failed to update request status' }, { status: 500 });
        }

        // Send approval email with password
        await sendApprovalEmail(
          currentRequest.email,
          currentRequest.full_name,
          userPassword,
          siteUrl
        );

        return NextResponse.json({
          request: updatedRequest,
          message: 'Request accepted. User account created with password. Credentials logged.',
          passwordProvided: true,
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
        console.error('[ADMIN_API] Error declining request:', updateError);
        return NextResponse.json({ error: 'Failed to decline request' }, { status: 500 });
      }

      return NextResponse.json({
        request: updatedRequest,
        message: 'Request declined.'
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
          console.error('[ADMIN_API] Error re-inviting user:', inviteError);
          return NextResponse.json({ error: `Failed to resend invitation: ${inviteError.message}` }, { status: 500 });
        }

        return NextResponse.json({
          message: 'Invitation resent.',
          invitation: inviteData,
        });
      } else {
        // User exists - send magic link
        const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({
          type: 'magiclink',
          email: currentRequest.email,
        });

        if (linkError) {
          console.error('[ADMIN_API] Error generating magic link:', linkError);
          return NextResponse.json({ error: `Failed to generate login link: ${linkError.message}` }, { status: 500 });
        }

        return NextResponse.json({
          message: 'User already has an account. Magic link generated for direct login.',
          magicLink: linkData?.properties?.action_link,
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
        console.error('[ADMIN_API] Error updating status:', updateError);
        return NextResponse.json({ error: 'Failed to update status' }, { status: 500 });
      }

      return NextResponse.json({ request: updatedRequest });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });

  } catch (err) {
    console.error('[ADMIN_API] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}