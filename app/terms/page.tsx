import type { Metadata } from "next"
import Link from "next/link"
import { LINKS } from "@/lib/landing-config"

export const metadata: Metadata = {
  title: "Terms of Service — FitTracker",
  description: "The terms that apply when you use FitTracker.",
  alternates: { canonical: "/terms" },
}

const LAST_UPDATED = "December 15, 2026"

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Using FitTracker",
    body: [
      "By creating an account or using FitTracker you agree to these terms. If you do not agree, please do not use the service.",
      "You must provide accurate account information and keep your sign-in secure. You are responsible for activity on your account.",
    ],
  },
  {
    title: "2. Not medical advice",
    body: [
      "FitTracker is a workout logging and planning tool. Nothing in the app is medical advice or a substitute for guidance from a qualified professional.",
      "Exercise carries inherent risk. Consult a doctor or qualified trainer before starting a new program, and stop if you feel pain or discomfort. You train at your own risk.",
    ],
  },
  {
    title: "3. Your data",
    body: [
      "You own the workout and fitness data you enter. You give us permission to store and process it to run FitTracker for you. How we handle personal data is described in our Privacy Policy.",
    ],
  },
  {
    title: "4. Plans and trials",
    body: [
      "FitTracker offers a Free plan and a Pro plan. New accounts receive a 7-day Pro trial. After the trial your account continues on the Free plan, which has usage limits described on our website.",
      "Paid plans are not currently available. If we introduce paid subscriptions, prices, billing terms and cancellation rules will be shown clearly before you pay.",
    ],
  },
  {
    title: "5. Acceptable use",
    body: [
      "Do not misuse the service: no attempts to break, overload or gain unauthorized access to it, no automated scraping, and no use that violates the law or others' rights.",
    ],
  },
  {
    title: "6. Availability and changes",
    body: [
      "We work to keep FitTracker reliable but do not guarantee uninterrupted or error-free service. We may change, add or remove features, and we may update these terms. Material changes will be communicated in the app or by email.",
    ],
  },
  {
    title: "7. Termination",
    body: ["You can stop using FitTracker at any time. We may suspend or end access for accounts that breach these terms or put the service at risk."],
  },
  {
    title: "8. Disclaimer and liability",
    body: [
      "FitTracker is provided “as is” without warranties of any kind. To the fullest extent permitted by law, we are not liable for indirect or consequential losses, or for any injury arising from your use of exercise information in the app.",
    ],
  },
  {
    title: "9. Contact",
    body: ["Questions about these terms can be sent to the contact address listed in our Privacy Policy."],
  },
]

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white" data-landing-page>
      <header className="border-b border-white/10 px-5 py-5">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/" className="font-bold">FitTracker</Link>
          <Link href={LINKS.privacy} className="text-sm text-white/60 hover:text-white">Privacy Policy</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-3xl font-bold md:text-4xl">Terms of Service</h1>
        <p className="mt-2 text-sm text-white/45">Last updated: {LAST_UPDATED}</p>
        <div className="mt-10 space-y-9">
          {SECTIONS.map((s) => (
            <section key={s.title} aria-labelledby={s.title}>
              <h2 id={s.title} className="text-lg font-semibold">{s.title}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/65">
                {s.body.map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
