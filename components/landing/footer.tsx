import Image from "next/image"
import Link from "next/link"
import { LINKS, SHOW_PRICING } from "@/lib/landing-config"
import { TrackedExternalLink } from "./tracked-link"

const col = "space-y-3 text-sm text-white/55"
const link = "transition-colors hover:text-white"

export function LandingFooter() {
  return (
    <footer className="border-t border-white/10 px-5 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5 font-bold text-white">
            <Image src="/fittracker-app-icon.png" alt="" width={28} height={28} className="rounded-lg" />
            FitTracker
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/50">Train smarter. Track progress. Get stronger.</p>
        </div>
        <nav aria-label="Product">
          <p className="mb-4 text-sm font-semibold text-white">Product</p>
          <ul className={col}>
            <li><a className={link} href="#features">Features</a></li>
            <li><a className={link} href="#how-it-works">How It Works</a></li>
            {SHOW_PRICING && <li><a className={link} href="#pricing">Pricing</a></li>}
            <li><Link className={link} href={LINKS.login}>Login</Link></li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="mb-4 text-sm font-semibold text-white">Legal</p>
          <ul className={col}>
            <li><Link className={link} href={LINKS.privacy}>Privacy Policy</Link></li>
            <li><Link className={link} href={LINKS.terms}>Terms of Service</Link></li>
          </ul>
        </nav>
        <nav aria-label="Follow and download">
          <p className="mb-4 text-sm font-semibold text-white">Follow</p>
          <ul className={col}>
            <li><a className={link} href={LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a className={link} href={LINKS.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
            <li><TrackedExternalLink className={link} href={LINKS.googlePlay} event="play_store_clicked" source="footer">Google Play</TrackedExternalLink></li>
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-xs text-white/35">
        © {new Date().getFullYear()} FitTracker. FitTracker is a training log, not medical advice. Consult a qualified professional before starting a new exercise program.
      </p>
    </footer>
  )
}
