"use client"

import type { ReactNode } from "react"
import { CircleCheck, Compass, EllipsisVertical, Share, Smartphone, SquarePlus, Download } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { buildExternalLink } from "@/lib/copy-link"
import { LINKS } from "@/lib/landing-config"
import type { PlatformInfo } from "@/lib/platform"
import { track } from "@/lib/analytics"
import { CopyLinkRow } from "./copy-link-row"

function Step({ n, icon, children }: { n: number; icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#AAFF00]/15 text-[#AAFF00]" aria-hidden="true">{icon}</span>
      <p className="pt-1.5 text-sm text-white/85"><span className="sr-only">Step {n}: </span>{children}</p>
    </li>
  )
}

export function InstallGuideDialog({ open, platform, onClose }: { open: boolean; platform: PlatformInfo; onClose: () => void }) {
  const ios = platform.isIOS
  const link = open ? buildExternalLink("/") : ""

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-md overflow-y-auto border-white/10 bg-[#141414] text-white">
        <DialogHeader>
          <DialogTitle className="text-xl">{ios ? "Add FitTracker to your Home Screen" : "Install FitTracker"}</DialogTitle>
          <DialogDescription className="text-white/65">
            {ios
              ? "Access your workouts instantly, just like an app. No App Store download required."
              : "Open FitTracker like an app from your home screen or app list. Optional — it works in your browser too."}
          </DialogDescription>
        </DialogHeader>

        {platform.isInAppBrowser && (
          <div className="rounded-xl border border-[#AAFF00]/30 bg-[#AAFF00]/10 p-3 text-sm text-white/85">
            <p className="font-medium text-white">You&apos;re in an in-app browser.</p>
            <p className="mt-1 text-xs text-white/65">
              Open this page in {ios ? "Safari" : "Chrome"} first (menu → Open in browser), or copy the link:
            </p>
            <div className="mt-3"><CopyLinkRow link={link} source="install_guide" /></div>
          </div>
        )}

        {ios ? (
          <ol className="space-y-4">
            <Step n={1} icon={<Compass className="h-5 w-5" />}>Open FitTracker in <b>Safari</b>.</Step>
            <Step n={2} icon={<Share className="h-5 w-5" />}>Tap the <b>Share</b> button in the browser toolbar.</Step>
            <Step n={3} icon={<SquarePlus className="h-5 w-5" />}>Scroll and select <b>Add to Home Screen</b>.</Step>
            <Step n={4} icon={<CircleCheck className="h-5 w-5" />}>Tap <b>Add</b>. If you see <b>Open as Web App</b>, leave it turned on.</Step>
            <Step n={5} icon={<Smartphone className="h-5 w-5" />}>Launch <b>FitTracker</b> from your Home Screen.</Step>
          </ol>
        ) : (
          <ol className="space-y-4">
            <Step n={1} icon={<Compass className="h-5 w-5" />}>Open FitTracker in <b>Chrome</b> (or your regular browser).</Step>
            <Step n={2} icon={<EllipsisVertical className="h-5 w-5" />}>Tap the <b>⋮ menu</b>.</Step>
            <Step n={3} icon={<Download className="h-5 w-5" />}>Choose <b>Install app</b> or <b>Add to Home screen</b>.</Step>
            <Step n={4} icon={<Smartphone className="h-5 w-5" />}>Confirm, then launch <b>FitTracker</b> from your home screen.</Step>
          </ol>
        )}

        {ios ? (
          <div className="space-y-2 text-xs leading-relaxed text-white/55">
            <p>Safari is the most reliable option. On iOS 16.4 or later, Chrome, Edge and Firefox can also add to the Home Screen from their Share menu — if you don&apos;t see the option, use Safari.</p>
            <p>The first time you open FitTracker from the Home Screen you may need to sign in again. Use the same Google account and your workouts will be there.</p>
          </div>
        ) : (
          <p className="text-xs text-white/55">
            Prefer an app?{" "}
            <a
              href={LINKS.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("play_store_clicked", { source: "install_guide" })}
              className="text-white underline underline-offset-4"
            >
              Get FitTracker on Google Play
            </a>
            .
          </p>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-xl border border-white/15 py-3 text-sm font-semibold text-white hover:bg-white/5"
        >
          Got it
        </button>
      </DialogContent>
    </Dialog>
  )
}
