import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/landing-config"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/privacy-policy", "/terms"],
        disallow: ["/api/", "/sign-in", "/onboarding", "/log-workout", "/workouts", "/progress", "/goals", "/templates", "/profile", "/settings", "/achievements", "/generate-workout", "/pricing", "/workout-complete"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
