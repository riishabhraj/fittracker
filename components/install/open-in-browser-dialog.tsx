"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { buildExternalLink } from "@/lib/copy-link"
import type { PlatformInfo } from "@/lib/platform"
import { track } from "@/lib/analytics"
import { CopyLinkRow } from "./copy-link-row"

export interface InAppDialogRequest {
  /** Path to open in the external browser (default /sign-in). */
  target?: string
  /** "restricted": we think this browser blocks Google sign-in. "help": user asked for help. */
  mode?: "restricted" | "help"
  /** Called when the user chooses to try anyway (e.g. start Google sign-in). */
  onContinue?: () => void
  /** Or navigate here when the user chooses to try anyway. */
  continueHref?: string
  source: string
}

function menuInstruction(p: PlatformInfo): string {
  if (p.isIOS) {
    switch (p.inAppName) {
      case "Instagram":
        return "Tap the ⋯ menu (top right), then choose “Open in external browser”."
      case "Facebook":
      case "Messenger":
        return "Tap the ⋯ menu, then choose “Open in Safari” (or “Open in browser”)."
      case "TikTok":
        return "Tap the ⋯ menu (top right), then choose “Open in browser”."
      default:
        return "Open this page's menu (⋯, or the share/compass icon) and choose “Open in Safari”."
    }
  }
  if (p.isAndroid) {
    return "Tap the ⋮ menu, then choose “Open in Chrome” or “Open in browser”."
  }
  return "Use your browser's menu to open this page in your regular browser."
}

export function OpenInBrowserDialog({
  request,
  platform,
  onClose,
}: {
  request: InAppDialogRequest | null
  platform: PlatformInfo
  onClose: () => void
}) {
  const [link, setLink] = useState("")

  useEffect(() => {
    if (request) {
      setLink(buildExternalLink(request.target ?? "/sign-in"))
      track("inapp_guidance_shown", { source: request.source, mode: request.mode ?? "restricted", app: platform.inAppName ?? "unknown" })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request])

  const browserName = platform.isIOS ? "Safari" : platform.isAndroid ? "Chrome" : "your browser"

  const continueAnyway = () => {
    if (!request) return
    track("inapp_continue_anyway", { source: request.source })
    // Remember the choice for this tab session so the user isn't asked again on the next page (no loops).
    try { sessionStorage.setItem("ft_inapp_ack", "1") } catch {}
    onClose()
    if (request.onContinue) request.onContinue()
    else if (request.continueHref) window.location.assign(request.continueHref)
  }

  return (
    <Dialog open={request !== null} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md border-white/10 bg-[#141414] text-white">
        <DialogHeader>
          <DialogTitle className="text-xl">Continue in your browser</DialogTitle>
          <DialogDescription className="text-white/65">
            {request?.mode === "help"
              ? "Google sign-in works best in a full browser. If it isn't working here, open FitTracker in "
              : "For the best experience, open FitTracker in Safari, Chrome or your preferred browser to securely sign in and access your workouts."}
            {request?.mode === "help" && `${browserName} instead.`}
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-sm text-white/80">
          <p className="font-medium text-white">{menuInstruction(platform)}</p>
          <p className="mt-1 text-xs text-white/50">Menu names vary slightly between apps.</p>
        </div>

        <div>
          <p className="mb-2 text-sm text-white/70">Can&apos;t find it? Copy the link and paste it into {browserName}:</p>
          <CopyLinkRow link={link} source={request?.source ?? "dialog"} />
        </div>

        <button
          type="button"
          onClick={continueAnyway}
          className="mx-auto text-sm text-white/55 underline-offset-4 hover:text-white hover:underline"
        >
          Try signing in here anyway
        </button>
      </DialogContent>
    </Dialog>
  )
}
