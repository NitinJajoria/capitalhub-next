import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { verifyToken } from "@/lib/auth/jwt";

// Define protected paths
const PROTECTED_API_PATHS = [
  "/api/events",
  "/api/investors",
  "/api/startups",
  "/api/chats",
  "/api/meetings"
];

// Define paths that should be protected for web users
const PROTECTED_WEB_PATHS = [
  "/investor",
  "/startup",
  "/community",
  "/chats"
];

// Define paths that should be accessible only to mobile with JWT
const MOBILE_ONLY_PATHS = [
  "/api/mobile/user",
  "/api/mobile/refresh-token"
];

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  
  // Check if this is an API route that needs protection
  const isProtectedApi = PROTECTED_API_PATHS.some(path => pathname.startsWith(path));
  
  // Check if this is a web route that needs protection
  const isProtectedWeb = PROTECTED_WEB_PATHS.some(path => pathname.startsWith(path));
  
  // Check if this is a mobile-only route
  const isMobileOnly = MOBILE_ONLY_PATHS.some(path => pathname.startsWith(path));
  
  // If not a protected route, allow the request
  if (!isProtectedApi && !isProtectedWeb && !isMobileOnly) {
    return NextResponse.next();
  }
  
  // For web routes, check NextAuth session
  if (isProtectedWeb) {
    const session = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!session) {
      // Redirect to login page
      return NextResponse.redirect(new URL("/login", req.url));
    }
    return NextResponse.next();
  }
  
  // For API routes, try both NextAuth session and JWT
  
  // 1. Try NextAuth token (for web)
  const session = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (session) {
    // Add user info to request headers for route handlers
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-user-id", session.id || session.sub);
    requestHeaders.set("x-user-role", session.role || "startup");
    
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }
  
  // 2. Try JWT token (for Flutter)
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);
    
    if (decoded) {
      // Add user info to request headers for route handlers
      const requestHeaders = new Headers(req.headers);
      requestHeaders.set("x-user-id", decoded.id);
      requestHeaders.set("x-user-role", decoded.role || "startup");
      
      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    }
  }
  
  // 3. If we reach here, authentication failed
  if (isProtectedWeb) {
    // Redirect web requests to login
    return NextResponse.redirect(new URL("/login", req.url));
  } else {
    // Return 401 for API requests
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
}

// Configure which routes use this middleware
export const config = {
  matcher: [
    // Protected API routes
    "/api/events/:path*",
    "/api/investors/:path*",
    "/api/startups/:path*",
    "/api/chats/:path*",
    "/api/meetings/:path*",
    // Mobile-only routes
    "/api/mobile/user/:path*",
    "/api/mobile/refresh-token/:path*",
    // Protected web routes
    "/investor/:path*",
    "/startup/:path*",
    "/community/:path*",
    "/chats/:path*"
  ],
};