import NextAuth from "next-auth"
import { NextResponse } from "next/server"
import authConfig from "./auth.config"

// Use edge-compatible config (no MongoDB adapter) for middleware
const { auth } = NextAuth(authConfig)

export default auth((req) => {
  if (req.auth) return

  // Logged-out visitors to the site root get the public landing page (rewritten, URL stays "/").
  // The Android app / installed PWAs open "/" too; the landing page sends those straight to
  // /sign-in client-side (see components/landing/native-redirect.tsx), exactly as before.
  if (req.nextUrl.pathname === "/") {
    return NextResponse.rewrite(new URL("/welcome", req.url))
  }

  return Response.redirect(new URL("/sign-in", req.url))
})

export const config = {
  matcher: [
    /*
     * Match all paths EXCEPT:
     * - /sign-in (public login page)
     * - /api/auth/* (Auth.js callback routes)
     * - /api/analytics (anonymous landing/install events; the route allowlists, size-caps and rate-limits itself)
     * - /_next/* (Next.js internals)
     * - /.*\..* (static files: .png, .ico, .json, .js, .css etc.)
     */
    "/((?!sign-in|reset-password|verify-email|privacy-policy|terms|welcome|api/auth|api/analytics|_next|[^?]*\\.(?:png|jpg|jpeg|gif|ico|svg|css|js|json|txt|xml|webp|woff2?)).*)",
  ],
}
