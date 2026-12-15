"use client"

import { useEffect } from "react"
import { useInstall } from "@/components/install/install-provider"
import { track } from "@/lib/analytics"

/** Records one landing page view per page load, after platform detection (no UA string is sent). */
export function LandingAnalytics() {
  const { platform } = useInstall()
  useEffect(() => {
    if (!platform.ready) return
    track("landing_viewed", { device: platform.device, inApp: platform.isInAppBrowser, app: platform.inAppName ?? "none" })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform.ready])
  return null
}
