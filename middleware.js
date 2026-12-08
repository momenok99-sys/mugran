import { NextResponse } from 'next/server';
import { findWorkProject } from './lib/workProjects';

export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  const pathname = request.nextUrl.pathname;
  requestHeaders.set('x-mugran-pathname', pathname);
  const caseSlug = pathname.match(/^\/(en|ar)\/work\/([^/]+)$/)?.[2];
  if (caseSlug && !findWorkProject(caseSlug)) {
    // Rewrite before the loading boundary starts streaming a successful status.
    return NextResponse.rewrite(new URL('/_missing-work-project', request.url), {
      status: 404, request: { headers: requestHeaders },
    });
  }
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
