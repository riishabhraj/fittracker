"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

const PUBLIC_PATHS = [
  "/sign-in",
  "/reset-password",
  "/verify-email",
  "/privacy-policy",
  "/terms",
  "/welcome",
  "/onboarding",
]

/**
 * Silently watches the session. If it expires or is missing, redirects to /sign-in.
 * Mount once in the root layout (inside SessionProvider).
 */
export function SessionGuard() {
  const { status } = useSession()
  const router = useRouter()

  useEffect(() => {
    const path = window.location.pathname
    // "/" is the dashboard for signed-in users and the public landing page (rewritten) for
    // visitors. Only the landing page marks itself with data-landing-page.
    const isLanding = path === "/" && !!document.querySelector("[data-landing-page]")
    const isPublic = isLanding || PUBLIC_PATHS.some((p) => path.startsWith(p))
    if (status === "unauthenticated" && !isPublic) {
      router.replace("/sign-in")
    }
  }, [status, router])

  return null
}
