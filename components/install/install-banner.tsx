"use client"

import { useCallback, useEffect, useState } from "react"
import { Smartphone, X } from "lucide-react"
import { useInstall } from "./install-provider"
import { getWorkoutStats } from "@/lib/workout-storage"
import { track } from "@/lib/analytics"

const KEY = "ft_install_banner_v1"
const DAY = 86_400_000
// Each dismissal hides the banner for longer: 30 days, then 90, then a year.
const SNOOZE_DAYS = [30, 90, 365]

interface DismissState { count: number; until: number }

function readState(): DismissState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const s = JSON.parse(raw)
      if (typeof s?.count === "number" && typeof s?.until === "number") return s
    }
  } catch {}
  return { count: 0, until: 0 }
}

/**
 * Dismissible dashboard banner, shown only after the user's first logged workout. Never shown in the native
 * app, an installed PWA or an in-app browser, and only when we can actually help: iOS (opens the manual
 * guide) or a browser that offered a native install prompt. Never mandatory.
 */
export function InstallBanner() {
  const { platform, canPromptInstall, installed, promptInstall, openInstallGuide } = useInstall()
  const [hasWorkout, setHasWorkout] = useState(false)
  const [dismissed, setDismissed] = useState(true)
  const [tracked, setTracked] = useState(false)

  useEffect(() => { setDismissed(readState().until > Date.now()) }, [])

  const refresh = useCallback(() => {
    getWorkoutStats().then((s) => setHasWorkout((s?.totalWorkouts ?? 0) >= 1)).catch(() => {})
  }, [])
  useEffect(() => {
    refresh()
    window.addEventListener("workoutDataChanged", refresh)
    return () => window.removeEventListener("workoutDataChanged", refresh)
  }, [refresh])

  const eligible =
    platform.ready && !platform.isNativeApp && !platform.isStandalone && !platform.isInAppBrowser &&
    !installed && (platform.isIOS || canPromptInstall)
  const visible = eligible && hasWorkout && !dismissed

  useEffect(() => {
    if (visible && !tracked) {
      setTracked(true)
      track("install_banner_shown", { device: platform.device })
    }
  }, [visible, tracked, platform.device])

  if (!visible) return null

  const dismiss = () => {
    const prev = readState()
    const days = SNOOZE_DAYS[Math.min(prev.count, SNOOZE_DAYS.length - 1)]
    try { localStorage.setItem(KEY, JSON.stringify({ count: prev.count + 1, until: Date.now() + days * DAY })) } catch {}
    setDismissed(true)
    track("install_banner_dismissed", { device: platform.device })
  }

  const act = () => {
    if (platform.isIOS) openInstallGuide("banner")
    else void promptInstall("banner")
  }

  return (
    <div
      role="region"
      aria-label="Add FitTracker to your home screen"
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-2xl border border-white/10 bg-[#141414] p-4 text-white shadow-xl"
    >
      <button type="button" onClick={dismiss} aria-label="Dismiss" className="absolute right-2 top-2 rounded-full p-1.5 text-white/50 hover:text-white">
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
      <div className="flex items-start gap-3 pr-6">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#AAFF00]/15">
          <Smartphone className="h-5 w-5 text-[#AAFF00]" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">Keep your workouts one tap away.</p>
          <p className="mt-1 text-sm text-white/65">Add FitTracker to your home screen for quick access to your training.</p>
          <div className="mt-3 flex items-center gap-3">
            <button type="button" onClick={act} className="rounded-lg bg-[#AAFF00] px-3.5 py-2 text-sm font-semibold text-black hover:opacity-90">
              {platform.isIOS ? "Show me how" : "Add to home screen"}
            </button>
            <button type="button" onClick={dismiss} className="text-sm text-white/55 hover:text-white">Not now</button>
          </div>
        </div>
      </div>
    </div>
  )
}
