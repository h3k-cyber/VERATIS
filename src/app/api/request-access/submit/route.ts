import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const requestSchema = z.object({
  full_name: z.string().min(2).max(100),
  email: z.string().email(),
  company_name: z.string().max(100).optional().nullable(),
  website_url: z.string().url().optional().nullable(),
  business_type: z.enum(['ecommerce', 'saas', 'agency', 'other']),
  message: z.string().max(1000).optional().nullable(),
});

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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = requestSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { full_name, email, company_name, website_url, business_type, message } = validation.data;

    // Validate website URL format if provided
    if (website_url && website_url.length > 0) {
      try {
        new URL(website_url);
      } catch {
        return NextResponse.json(
          { error: 'Invalid website URL format' },
          { status: 400 }
        );
      }
    }

    // Basic rate limiting - check for recent submissions from same email
    const supabaseClient = getServiceRoleClient();
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

    const { data: recentRequests } = await supabaseClient
      .from('access_requests')
      .select('id')
      .eq('email', email)
      .gte('created_at', oneHourAgo);

    if (recentRequests && recentRequests.length > 0) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait before submitting again.' },
        { status: 429 }
      );
    }

    const { data, error } = await supabaseClient
      .from('access_requests')
      .insert([{
        full_name: validation.data.full_name,
        email: validation.data.email,
        company_name: validation.data.company_name,
        website_url: validation.data.website_url,
        business_type: validation.data.business_type,
        message: validation.data.message,
        status: 'pending',
      }])
      .select()
      .single();

    if (error) {
      console.error('[REQUEST_ACCESS] Database error:', error);
      return NextResponse.json(
        { error: 'Failed to submit request. Please try again later.' },
        { status: 500 }
      );
    }

    console.log('[REQUEST_ACCESS] Request submitted successfully:', data?.id);

    return NextResponse.json(
      { success: true, requestId: data?.id },
      { status: 201 }
    );

  } catch (error) {
    console.error('[REQUEST_ACCESS] Unexpected error:', error instanceof Error ? error.stack : JSON.stringify(error, null, 2));
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}