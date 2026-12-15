"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useSession } from "next-auth/react"
import { usePlatform } from "@/hooks/use-platform"
import { UNKNOWN_PLATFORM, type PlatformInfo } from "@/lib/platform"
import { track } from "@/lib/analytics"
import { InstallGuideDialog } from "./install-guide-dialog"
import { OpenInBrowserDialog, type InAppDialogRequest } from "./open-in-browser-dialog"

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

interface InstallContextValue {
  platform: PlatformInfo
  /** True only when the browser has actually offered a native install prompt (Chromium). */
  canPromptInstall: boolean
  /** True once the browser reported the app was installed (reliable on Chromium only). */
  installed: boolean
  promptInstall: (source: string) => Promise<"accepted" | "dismissed" | "unavailable">
  /** Opens the manual install instructions (iOS Add to Home Screen / Android menu steps). */
  openInstallGuide: (source: string) => void
  /** Opens the "continue in your browser" dialog for restricted in-app browsers. */
  openInAppDialog: (request: InAppDialogRequest) => void
}

const InstallContext = createContext<InstallContextValue>({
  platform: UNKNOWN_PLATFORM,
  canPromptInstall: false,
  installed: false,
  promptInstall: async () => "unavailable",
  openInstallGuide: () => {},
  openInAppDialog: () => {},
})

export const useInstall = () => useContext(InstallContext)

function onceThisSession(key: string): boolean {
  try {
    if (sessionStorage.getItem(key)) return false
    sessionStorage.setItem(key, "1")
    return true
  } catch {
    return true
  }
}

export function InstallProvider({ children }: { children: ReactNode }) {
  const platform = usePlatform()
  const { status } = useSession()
  const deferred = useRef<BeforeInstallPromptEvent | null>(null)
  const [canPromptInstall, setCanPrompt] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [inApp, setInApp] = useState<InAppDialogRequest | null>(null)

  // Capture the Chromium install event as early as possible so every page can use it.
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault()
      deferred.current = e as BeforeInstallPromptEvent
      setCanPrompt(true)
    }
    const onInstalled = () => {
      // appinstalled is the browser's own evidence the install succeeded.
      track("app_installed", { source: "browser_event" })
      deferred.current = null
      setCanPrompt(false)
      setInstalled(true)
    }
    window.addEventListener("beforeinstallprompt", onBeforeInstall)
    window.addEventListener("appinstalled", onInstalled)
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall)
      window.removeEventListener("appinstalled", onInstalled)
    }
  }, [])

  // Lightweight launch signals, once per browser session. No fitness or personal data.
  useEffect(() => {
    if (platform.ready && platform.isStandalone && onceThisSession("ft_standalone_tracked")) {
      track("standalone_launched", { device: platform.device })
    }
  }, [platform])
  useEffect(() => {
    if (platform.ready && status === "authenticated" && onceThisSession("ft_session_tracked")) {
      track("session_started", { device: platform.device, standalone: platform.isStandalone, native: platform.isNativeApp })
    }
  }, [platform, status])

  const promptInstall = useCallback(async (source: string) => {
    const ev = deferred.current
    if (!ev) return "unavailable" as const
    try {
      await ev.prompt()
      const { outcome } = await ev.userChoice
      track(outcome === "accepted" ? "install_prompt_accepted" : "install_prompt_dismissed", { source })
      deferred.current = null
      setCanPrompt(false)
      return outcome
    } catch {
      return "unavailable" as const
    }
  }, [])

  const openInstallGuide = useCallback(
    (source: string) => {
      track(platform.isIOS ? "ios_install_opened" : "android_install_instructions_opened", { source })
      setGuideOpen(true)
    },
    [platform.isIOS],
  )

  const value = useMemo<InstallContextValue>(
    () => ({ platform, canPromptInstall, installed, promptInstall, openInstallGuide, openInAppDialog: setInApp }),
    [platform, canPromptInstall, installed, promptInstall, openInstallGuide],
  )

  return (
    <InstallContext.Provider value={value}>
      {children}
      <InstallGuideDialog open={guideOpen} platform={platform} onClose={() => setGuideOpen(false)} />
      <OpenInBrowserDialog request={inApp} platform={platform} onClose={() => setInApp(null)} />
    </InstallContext.Provider>
  )
}
