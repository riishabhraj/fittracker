"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { LINKS, SHOW_PRICING } from "@/lib/landing-config"
import { GetStartedLink } from "./get-started-link"

const NAV = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  ...(SHOW_PRICING ? [{ href: "#pricing", label: "Pricing" }] : []),
]

export function LandingNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f0f0f]/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-white" aria-label="FitTracker home">
          <Image src="/fittracker-app-icon.png" alt="" width={32} height={32} className="rounded-lg" />
          FitTracker
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="text-sm text-white/65 transition-colors hover:text-white">{n.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <GetStartedLink href={LINKS.login} source="nav_login" className="text-sm text-white/65 transition-colors hover:text-white">Login</GetStartedLink>
          <GetStartedLink href={LINKS.getStarted} source="nav" className="rounded-lg bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90">
            Get Started
          </GetStartedLink>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="landing-mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="landing-mobile-menu" className="border-t border-white/10 px-5 pb-5 pt-3 md:hidden">
          <ul className="space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-3 text-white/80">{n.label}</a>
              </li>
            ))}
            <li>
              <GetStartedLink href={LINKS.login} source="mobile_login" onNavigate={() => setOpen(false)} className="block rounded-lg px-2 py-3 text-white/80">Login</GetStartedLink>
            </li>
          </ul>
          <GetStartedLink href={LINKS.getStarted} source="mobile_menu" onNavigate={() => setOpen(false)} className="mt-2 block rounded-lg bg-[#AAFF00] px-4 py-3 text-center font-semibold text-black">
            Get Started for Free
          </GetStartedLink>
        </div>
      )}
    </header>
  )
}
