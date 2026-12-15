"use client"

import { useInstall } from "@/components/install/install-provider"
import { LINKS } from "@/lib/landing-config"
import { TrackedExternalLink } from "./tracked-link"

const linkCls = "text-white/80 underline underline-offset-4 transition-colors hover:text-white"

/**
 * One subtle, device-specific line under the hero CTAs. Renders nothing until detection has run and
 * reserves its height so the layout does not jump. Never shown in the native app or an installed PWA.
 */
export function InstallLine() {
  const { platform, canPromptInstall, promptInstall, openInstallGuide } = useInstall()
  let content: React.ReactNode = null

  if (platform.ready && !platform.isNativeApp && !platform.isStandalone) {
    if (platform.isIOS) {
      content = (
        <button type="button" onClick={() => openInstallGuide("hero")} className={linkCls}>
          Using an {platform.device === "ipad" ? "iPad" : "iPhone"}? Add FitTracker to your home screen.
        </button>
      )
    } else if (platform.isAndroid) {
      content = (
        <>
          <TrackedExternalLink href={LINKS.googlePlay} event="play_store_clicked" source="hero" className={linkCls}>
            Get it on Google Play
          </TrackedExternalLink>
          {!platform.isInAppBrowser && (
            <>
              <span aria-hidden="true" className="mx-2 text-white/25">·</span>
              <button
                type="button"
                onClick={() => (canPromptInstall ? promptInstall("hero") : openInstallGuide("hero"))}
                className={linkCls}
              >
                Install web app
              </button>
            </>
          )}
        </>
      )
    } else if (canPromptInstall) {
      content = (
        <button type="button" onClick={() => promptInstall("hero")} className={linkCls}>
          Install web app
        </button>
      )
    }
  }

  return <p className="mt-3 min-h-[1.75rem] text-sm text-white/50">{content}</p>
}
