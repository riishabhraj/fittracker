/**
 * Single source of truth for landing-page links and plan copy.
 * Plan copy mirrors what the app actually enforces today (see app/pricing/page.tsx and
 * the free-tier limits in app/api/templates + app/api/goals). It deliberately contains
 * no prices and no AI-generation claims — payments and AI are not live yet.
 */

/**
 * Pricing/plan content is switched OFF while FitTracker is presented as free to start.
 * To bring it back once payments are integrated: set SHOW_PRICING = true. That re-enables the
 * Pricing section, the nav/footer "Pricing" links, the "Pro" badge and the plan-aware FAQ/meta copy.
 */
export const SHOW_PRICING = false

export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://workout-logger-swart.vercel.app"

export const LINKS = {
  getStarted: "/sign-in",
  login: "/sign-in",
  privacy: "/privacy-policy",
  terms: "/terms",
  instagram: "https://www.instagram.com/fittrackker/",
  youtube: "https://www.youtube.com/channel/UCbjiA5Ad3aak8neqLccct2A",
  // Verified to resolve to the "FitTracker - Apps on Google Play" listing.
  googlePlay: "https://play.google.com/store/apps/details?id=com.rishabhraj.fittracker",
} as const

export const BRAND = {
  tagline: "Train smarter. Track progress. Get stronger.",
  bg: "#0f0f0f",
  accent: "#AAFF00",
} as const

export const FREE_PLAN_FEATURES = [
  "Unlimited workout logging",
  "Workout history & personal records",
  "Basic charts & streak tracking",
  "Up to 3 saved templates",
  "Up to 3 fitness goals",
] as const

export const PRO_PLAN_FEATURES = [
  "Everything in Free",
  "Unlimited saved templates",
  "Unlimited fitness goals",
  "Advanced analytics & plateau detection",
  "PDF progress reports",
] as const

const FAQ_WITH_PLANS: { q: string; a: string }[] = [
  {
    q: "What is FitTracker?",
    a: "FitTracker is a workout tracker and planner. You log sets, reps and weights, see how your strength is progressing, save reusable routines and set fitness goals — all in one place.",
  },
  {
    q: "Is FitTracker free to use?",
    a: "Yes. Workout logging, history and basic progress tracking are free. Every new account also gets a 7-day Pro trial with no payment details required. Paid plans are not available yet.",
  },
  {
    q: "Can I use FitTracker on an iPhone?",
    a: "Yes. Open FitTracker in Safari, sign in and start logging. You can also add it to your Home Screen from Safari's Share menu so it opens like an app.",
  },
  {
    q: "Do I need to download the application?",
    a: "No. FitTracker works in your browser on phones, tablets and computers. Android users can optionally install the app from Google Play.",
  },
  {
    q: "Can I access my workouts across multiple devices?",
    a: "Yes. Your workouts and progress are tied to your account, so signing in with the same Google account on another device shows the same data.",
  },
  {
    q: "What is included in FitTracker Pro?",
    a: "Pro adds unlimited templates and goals, advanced analytics with plateau detection, and PDF progress reports. Everyone starts with a 7-day Pro trial so you can try it first.",
  },
]

const FAQ_FREE: { q: string; a: string }[] = [
  {
    q: "What is FitTracker?",
    a: "FitTracker is a workout tracker and planner. You log sets, reps and weights, see how your strength is progressing, save reusable routines and set fitness goals — all in one place.",
  },
  {
    q: "Is FitTracker free to use?",
    a: "FitTracker is free to start. Create an account with Google and begin logging workouts right away. Core workout tracking is free, and some advanced features may have limits.",
  },
  FAQ_WITH_PLANS[2],
  FAQ_WITH_PLANS[3],
  FAQ_WITH_PLANS[4],
  {
    q: "What can I do with FitTracker?",
    a: "Log workouts, track strength progression and personal records, build reusable templates, set goals and earn achievements, and spot plateaus with training insights.",
  },
]

export const FAQ = SHOW_PRICING ? FAQ_WITH_PLANS : FAQ_FREE
