import type { Metadata } from "next"
import { FAQ, SHOW_PRICING, SITE_URL } from "@/lib/landing-config"
import { LandingNav } from "@/components/landing/landing-nav"
import { LandingFooter } from "@/components/landing/footer"
import { NATIVE_REDIRECT_INLINE, NativeRedirect } from "@/components/landing/native-redirect"
import { LandingAnalytics } from "@/components/landing/landing-analytics"
import { FaqSection, Features, FinalCta, Hero, HowItWorks, Platforms, Pricing, Problem } from "@/components/landing/sections"

const title = "FitTracker — Train smarter. Track progress. Get stronger."
const description = SHOW_PRICING
  ? "Log workouts, visualize your strength progression and build reusable training routines. FitTracker works in your browser on iPhone, Android and desktop. Free to start with a 7-day Pro trial."
  : "Log workouts, visualize your strength progression and build reusable training routines. FitTracker is free to start and works in your browser on iPhone, Android and desktop."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "FitTracker",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "FitTracker",
      url: SITE_URL,
      applicationCategory: "HealthApplication",
      operatingSystem: "Web, Android",
      description,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
}

export default function WelcomePage() {
  return (
    // data-landing-page lets the shared layout (session guard, bottom nav) know this is the public page.
    <div data-landing-page className="min-h-screen bg-[#0f0f0f] text-white antialiased">
      <script dangerouslySetInnerHTML={{ __html: NATIVE_REDIRECT_INLINE }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NativeRedirect />
      <LandingAnalytics />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <LandingNav />
      <main id="main">
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <Platforms />
        {SHOW_PRICING && <Pricing />}
        <FaqSection />
        <FinalCta />
      </main>
      <LandingFooter />
    </div>
  )
}
