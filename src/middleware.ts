import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    // In production, check for valid admin session
    // For now, allow all — authentication will be added in Phase 2
    return NextResponse.next()
  }

  // Protect account routes
  if (pathname.startsWith('/account')) {
    // Check for user session
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/account/:path*'],
}
