import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { consumeCredentialToken } from '@/lib/secure-credentials';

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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json({ error: 'Token required' }, { status: 400 });
    }

    const result = await consumeCredentialToken(token);

    if (!result.success) {
      const status = result.error?.includes('expired') ? 410 :
                     result.error?.includes('already been used') ? 410 : 404;
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status });
    }

    // Return the decrypted password - this is the only time it's exposed
    // and only to the user who clicked the secure link
    return NextResponse.json({
      success: true,
      email: result.email,
      fullName: result.fullName,
      temporaryPassword: result.temporaryPassword,
    });

  } catch (err) {
    console.error('[CREDENTIAL_API] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}