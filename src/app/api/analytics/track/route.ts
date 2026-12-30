import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const analyticsEventSchema = z.object({
  event_id: z.string().uuid(),
  visitor_id: z.string().uuid().nullable(),
  page_path: z.string().min(1).max(500),
  device_type: z.enum(['desktop', 'mobile', 'tablet', 'unknown']),
  traffic_source: z.enum(['direct', 'search', 'social', 'referral', 'unknown']),
  referrer_domain: z.string().max(255).nullable(),
});

const APPROVED_ROUTES = [
  '/',
  '/technology',
  '/methodology',
  '/pricing',
  '/sample-report',
  '/sample-certificate',
  '/request-access',
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = analyticsEventSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json({ error: 'Invalid request data' }, { status: 400 });
    }

    const {
      event_id, visitor_id, page_path, device_type, traffic_source, referrer_domain
    } = validatedData.data;

    const basePath = page_path.split('?')[0];
    if (!APPROVED_ROUTES.includes(basePath)) {
      return NextResponse.json({ error: 'Route not tracked' }, { status: 200 });
    }

    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll() { return cookieStore.getAll(); },
          setAll(cookiesToSet) {},
        },
      }
    );

    const { error } = await supabase
      .from('analytics_events')
      .insert([{
        event_id, visitor_id, page_path: basePath, device_type, traffic_source, referrer_domain,
      }]);

    if (error) {
      if (error.code === '23505') return NextResponse.json({ status: 'duplicate' }, { status: 200 });
      console.error('Analytics insertion error:', error);
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }

    return NextResponse.json({ status: 'success' }, { status: 201 });
  } catch (error) {
    console.error('Unexpected error in analytics tracking:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
