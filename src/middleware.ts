import { type NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  // Allow all routes for now - fix authentication issues later
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};