import Link from "next/link"
import {
  Activity, BarChart3, Check, ClipboardList, Download, Laptop, Smartphone, Tablet, Target, Trophy,
  Zap, NotebookPen, HelpCircle, EyeOff, Layers, LineChart,
} from "lucide-react"
import { FAQ, FREE_PLAN_FEATURES, LINKS, PRO_PLAN_FEATURES, SHOW_PRICING } from "@/lib/landing-config"
import { ProductShot, IllustrativeNote } from "./product-shot"
import { GetStartedLink } from "./get-started-link"
import { InstallGuideButton } from "./install-guide-button"
import { InstallLine } from "./install-line"
import { TrackedExternalLink } from "./tracked-link"
import { DashboardPreview, InsightPreview, LogWorkoutPreview, ProgressPreview } from "./previews"

const ACCENT = "#AAFF00"

export const primaryCta =
  "inline-flex items-center justify-center rounded-xl bg-[#AAFF00] px-7 py-3.5 text-base font-semibold text-black shadow-[0_0_40px_-10px_#AAFF00] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
const secondaryCta =
  "inline-flex items-center justify-center rounded-xl border border-white/15 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

function Section({ id, labelledBy, children, className = "" }: { id?: string; labelledBy: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-20 px-5 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

function Heading({ id, eyebrow, title, intro }: { id: string; eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>{eyebrow}</p>}
      <h2 id={id} className="text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-white/60">{intro}</p>}
    </div>
  )
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden px-5 pb-20 pt-16 md:pb-28 md:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.14] blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${ACCENT}, transparent)` }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="text-center lg:text-left">
          <p className="mb-5 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            Workout tracking &amp; planning · Free to start
          </p>
          <h1 id="hero-title" className="text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Train smarter. Track progress. <span style={{ color: ACCENT }}>Get stronger.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/65 lg:mx-0">
            Track your workouts, visualize your strength progression and build personalized training routines — all in one place.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <GetStartedLink href={LINKS.getStarted} source="hero" className={primaryCta}>Get Started for Free</GetStartedLink>
            <a href="#features" className={secondaryCta}>Explore Features</a>
          </div>
          <p className="mt-6 text-sm text-white/45">
            <Smartphone className="mr-2 inline h-4 w-4 align-[-2px]" aria-hidden="true" />
            Works in your browser on iPhone, Android and desktop — nothing to install.
          </p>
          <InstallLine />
        </div>

        <div className="relative">
          <div className="hidden md:ml-28 md:block lg:ml-36">
            <ProductShot frame="window" alt="FitTracker dashboard showing weekly activity, streak and training volume">
              <DashboardPreview />
            </ProductShot>
          </div>
          <div className="md:absolute md:-bottom-10 md:-left-6 md:w-[210px] lg:-left-10">
            <ProductShot alt="FitTracker workout logging screen with sets, reps and a new personal record" className="max-w-[260px]">
              <LogWorkoutPreview />
            </ProductShot>
          </div>
          <IllustrativeNote />
        </div>
      </div>
    </section>
  )
}

const PROBLEMS = [
  { icon: EyeOff, title: "Forgetting what you lifted last time", body: "Without last session's numbers in front of you, every set is a guess." },
  { icon: NotebookPen, title: "Workouts scattered across notes", body: "Notes apps and screenshots are hard to search and impossible to chart." },
  { icon: HelpCircle, title: "Not knowing if you're getting stronger", body: "Progress feels invisible until you can actually see the trend." },
  { icon: Layers, title: "Struggling to structure a routine", body: "Rebuilding your split every session wastes time and breaks consistency." },
  { icon: LineChart, title: "No meaningful training insights", body: "Raw logs don't tell you when a lift has stalled or what you're neglecting." },
]

export function Problem() {
  return (
    <Section labelledBy="problem-title" className="border-t border-white/10">
      <Heading id="problem-title" eyebrow="The problem" title="Training hard is easy. Knowing it's working isn't." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROBLEMS.map(({ icon: Icon, title, body }) => (
          <li key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <Icon className="mb-4 h-6 w-6 text-white/50" aria-hidden="true" />
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{body}</p>
          </li>
        ))}
        <li className="rounded-2xl border p-6" style={{ borderColor: `${ACCENT}55`, background: `${ACCENT}10` }}>
          <Zap className="mb-4 h-6 w-6" style={{ color: ACCENT }} aria-hidden="true" />
          <h3 className="font-semibold text-white">One place for all of it</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            FitTracker keeps your workouts, history, routines and progress together, so you can stop guessing and start getting stronger.
          </p>
        </li>
      </ul>
    </Section>
  )
}

const FEATURES = [
  { icon: Activity, title: "Fast workout logging", body: "Log sets, reps and weight in a few taps. Your previous numbers are suggested so you always know what to beat.", pro: false },
  { icon: BarChart3, title: "Strength progression", body: "See estimated 1RM trends per exercise and know whether you're actually getting stronger.", pro: false },
  { icon: Trophy, title: "Personal records", body: "New records are detected automatically while you train, and your best lifts are always one tap away.", pro: false },
  { icon: ClipboardList, title: "Reusable templates", body: "Build a routine once and start it in a tap. Perfect for push/pull/legs or any split you run.", pro: false },
  { icon: Target, title: "Goals & achievements", body: "Set goals, protect your streak and unlock achievements as you stay consistent.", pro: false },
  { icon: Zap, title: "Training insights & plateau detection", body: "Spot lifts that have stalled and see which muscle groups you're training most.", pro: true },
]

export function Features() {
  return (
    <Section id="features" labelledBy="features-title" className="border-t border-white/10">
      <Heading
        id="features-title"
        eyebrow="Features"
        title="Everything you need to make progress measurable"
        intro="Built for lifters who want clear numbers, not clutter."
      />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body, pro }) => (
          <li key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${ACCENT}1f` }}>
                <Icon className="h-5 w-5" style={{ color: ACCENT }} aria-hidden="true" />
              </span>
              {SHOW_PRICING && pro && <span className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] font-medium text-white/60">Pro</span>}
            </div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid items-start gap-8 md:grid-cols-2">
        <div>
          <ProductShot frame="window" alt="Strength progression chart showing estimated one-rep max for squat over ten sessions">
            <ProgressPreview />
          </ProductShot>
          <p className="mt-4 text-center text-sm text-white/55">Watch your strength trend, not just single sessions.</p>
        </div>
        <div>
          <ProductShot frame="window" alt="Training insight highlighting a possible plateau on overhead press">
            <InsightPreview />
          </ProductShot>
          <p className="mt-4 text-center text-sm text-white/55">Know when to push, deload or change things up.</p>
        </div>
      </div>
      <IllustrativeNote />
    </Section>
  )
}

const STEPS = [
  { n: "1", title: "Create your account", body: "Sign in with Google in seconds. Add a few details so FitTracker fits your training." },
  { n: "2", title: "Plan and log your workouts", body: "Start from a template or build a session, then log every set as you train." },
  { n: "3", title: "Track progress and improve", body: "Review your history, records and trends, then adjust your training with confidence." },
]

export function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-title" className="border-t border-white/10">
      <Heading id="how-title" eyebrow="How it works" title="Start tracking in minutes" />
      <ol className="grid gap-5 md:grid-cols-3">
        {STEPS.map((s) => (
          <li key={s.n} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <span className="mb-5 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-black" style={{ background: ACCENT }}>
              {s.n}
            </span>
            <h3 className="text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

const PLATFORMS = [
  { icon: Smartphone, title: "iPhone", body: "Open FitTracker in Safari. Tap Share → Add to Home Screen to launch it like an app.", guide: true },
  { icon: Smartphone, title: "Android", body: "Use it in Chrome, or install the app from Google Play if you prefer." },
  { icon: Laptop, title: "Desktop", body: "Review your history and progress on a bigger screen in any modern browser." },
  { icon: Tablet, title: "Tablet", body: "Log at the gym or plan your week from a tablet — same account, same data." },
]

export function Platforms() {
  return (
    <Section labelledBy="platforms-title" className="border-t border-white/10">
      <Heading
        id="platforms-title"
        eyebrow="Anywhere you train"
        title="One account. Every device."
        intro="Nothing to install to get started. Sign in on any device and your workouts and progress are there."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORMS.map(({ icon: Icon, title, body, guide }) => (
          <li key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <Icon className="mb-4 h-6 w-6" style={{ color: ACCENT }} aria-hidden="true" />
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{body}</p>
            {guide && (
              <InstallGuideButton source="platforms" className="mt-3 text-sm text-white/80 underline underline-offset-4 hover:text-white">
                Show me how
              </InstallGuideButton>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center">
        <TrackedExternalLink
          href={LINKS.googlePlay}
          event="play_store_clicked"
          source="platforms"
          className="inline-flex items-center gap-2 text-sm text-white/65 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Prefer an app? Get FitTracker on Google Play
        </TrackedExternalLink>
      </p>
    </Section>
  )
}

function PlanList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((f) => (
        <li key={f} className="flex items-start gap-3 text-sm text-white/75">
          <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} aria-hidden="true" />
          {f}
        </li>
      ))}
    </ul>
  )
}

export function Pricing() {
  return (
    <Section id="pricing" labelledBy="pricing-title" className="border-t border-white/10">
      <Heading
        id="pricing-title"
        eyebrow="Plans"
        title="Start free. Try Pro for 7 days."
        intro="Every new account gets a 7-day Pro trial, no payment details needed. After the trial you continue on the Free plan."
      />
      <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
          <h3 className="text-xl font-bold text-white">Free</h3>
          <p className="mt-1 text-sm text-white/50">Everything you need to log consistently</p>
          <PlanList items={FREE_PLAN_FEATURES} />
          <Link href={LINKS.getStarted} className={`${secondaryCta} mt-8 w-full`}>Get Started for Free</Link>
        </div>
        <div className="relative rounded-2xl border p-7" style={{ borderColor: `${ACCENT}66`, background: `${ACCENT}0d` }}>
          <span className="absolute right-6 top-6 rounded-full px-2.5 py-1 text-[11px] font-semibold text-black" style={{ background: ACCENT }}>
            7-day trial
          </span>
          <h3 className="text-xl font-bold text-white">Pro</h3>
          <p className="mt-1 text-sm text-white/55">Deeper analytics for serious progress</p>
          <PlanList items={PRO_PLAN_FEATURES} />
          <Link href={LINKS.getStarted} className={`${primaryCta} mt-8 w-full`}>Start your free trial</Link>
          <p className="mt-3 text-center text-xs text-white/45">Paid Pro plans are not available yet.</p>
        </div>
      </div>
    </Section>
  )
}

export function FaqSection() {
  return (
    <Section id="faq" labelledBy="faq-title" className="border-t border-white/10">
      <Heading id="faq-title" eyebrow="FAQ" title="Questions, answered" />
      <div className="mx-auto max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
        {FAQ.map(({ q, a }) => (
          <details key={q} className="group px-6 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden="true" className="text-xl text-white/40 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-white/60">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="px-5 pb-24">
      <div
        className="mx-auto max-w-4xl rounded-3xl border px-6 py-16 text-center md:py-20"
        style={{ borderColor: `${ACCENT}44`, background: `radial-gradient(60% 100% at 50% 0%, ${ACCENT}1f, transparent), #141414` }}
      >
        <h2 id="cta-title" className="text-3xl font-bold tracking-tight text-white md:text-5xl">Your next workout starts here.</h2>
        <p className="mx-auto mt-4 max-w-lg text-white/60">Create a free account and log your first session in minutes.</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3">
          <GetStartedLink href={LINKS.getStarted} source="final_cta" className={primaryCta}>Start Tracking for Free</GetStartedLink>
          <TrackedExternalLink href={LINKS.googlePlay} event="play_store_clicked" source="final_cta" className="text-sm text-white/55 underline-offset-4 hover:text-white hover:underline">
            Or download on Google Play
          </TrackedExternalLink>
        </div>
      </div>
    </section>
  )
}
