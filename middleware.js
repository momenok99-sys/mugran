import { NextResponse } from 'next/server';
import { getRouteInfo } from './lib/seo';

export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  const pathname = request.nextUrl.pathname;
  requestHeaders.set('x-mugran-pathname', pathname);
  const { known } = getRouteInfo(pathname);
  if (!known && /^\/(en|ar)\/work\/[^/]+(?:\/film)?$/.test(pathname)) {
    // Rewrite before the loading boundary starts streaming a successful status.
    return NextResponse.rewrite(new URL('/_missing-work-project', request.url), {
      status: 404, request: { headers: requestHeaders },
    });
  }
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  // Keep unlisted application routes (such as a CMS or sign-in screen) outside search.
  if (!known) response.headers.set('X-Robots-Tag', 'noindex');
  return response;
}

export const config = {
  matcher: ['/en/work/:path*', '/ar/work/:path*', '/((?!api(?:/|$)|_next(?:/|$)|.*\\..*).*)'],
};
