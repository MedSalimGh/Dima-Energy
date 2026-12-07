import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

function resolveBackendBaseUrl(): string {
  const raw = (process.env.FLASK_BACKEND_URL || 'http://127.0.0.1:5000')
    .trim()
    .replace(/\/+$/, '');
  return /^https?:\/\//i.test(raw) ? raw : `http://${raw}`;
}

export function proxy(request: NextRequest) {
  const targetUrl = new URL(
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
    resolveBackendBaseUrl()
  );
  return NextResponse.rewrite(targetUrl);
}

export const config = {
  matcher: [
    '/api/me',
    '/api/auth/:path*',
    '/api/client/:path*',
    '/api/scenarios/:path*',
    '/api/approvals/:path*',
    '/api/invoices/:path*',
    '/api/traceability/:path*',
    '/api/admin/:path*',
    '/invoice/:path*',
    '/approve/:path*',
  ],
};
