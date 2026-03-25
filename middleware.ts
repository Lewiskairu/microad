import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const { pathname } = req.nextUrl;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  // Protect admin and client routes
  if (pathname.startsWith('/admin') || pathname.startsWith('/client')) {
    // If Supabase isn't configured, bypass auth for UI development
    if (!supabaseUrl) {
      console.warn("Bypassing Auth Middleware since Supabase is not configured.");
      return res;
    }

    // Basic cookie session check (requires @supabase/auth-helpers-nextjs setup usually)
    // We will conditionally handle this to avoid breaking if keys are missing
    try {
      // Lazy-import to prevent errors when keys are totally missing
      const { createMiddlewareClient } = require('@supabase/auth-helpers-nextjs');
      const supabase = createMiddlewareClient({ req, res });
      
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        return NextResponse.redirect(new URL('/login', req.url));
      }

      if (pathname.startsWith('/admin')) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
          
        if (profile?.role !== 'admin') {
          return NextResponse.redirect(new URL('/client', req.url));
        }
      }
    } catch (e) {
      console.error("Middleware Auth Error:", e);
      // Fallback for missing library configuration during dev
    }
  }

  return res;
}

export const config = {
  matcher: ['/admin/:path*', '/client/:path*']
};
