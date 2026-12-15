"use client"

import { useEffect, useState } from "react"
import { detectPlatformFromBrowser, UNKNOWN_PLATFORM, type PlatformInfo } from "@/lib/platform"

/**
 * SSR-safe: returns UNKNOWN_PLATFORM (ready: false) on the server and on the first client render,
 * then the detected platform after mount. Avoids hydration mismatches.
 */
export function usePlatform(): PlatformInfo {
  const [info, setInfo] = useState<PlatformInfo>(UNKNOWN_PLATFORM)
  useEffect(() => {
    setInfo(detectPlatformFromBrowser())
  }, [])
  return info
}
