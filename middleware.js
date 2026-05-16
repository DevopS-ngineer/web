// middleware.js
// YE FILE: Protected routes ko guard karna (bina login access nahi)

import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export function middleware(request) {
  // Get token from Authorization header or cookie
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.split(' ')[1];
  
  // Get pathname
  const { pathname } = request.nextUrl;
  
  // Public paths (bina login access)
  const publicPaths = ['/login', '/register', '/api/auth/login', '/api/auth/register'];
  
  // Check if path is public
  if (publicPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next();  // Allow access
  }
  
  // For API routes that need authentication
  if (pathname.startsWith('/api/')) {
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }
    
    // Token valid - allow request
    return NextResponse.next();
  }
  
  // For dashboard and other protected pages
  if (!token) {
    // Redirect to login
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
  
  const decoded = verifyToken(token);
  if (!decoded) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/api/customers/:path*',
    '/api/user/:path*'
  ]
};