"use client"

import { useRef, useState } from "react"
import { Check, Copy, Share2 } from "lucide-react"
import { copyText } from "@/lib/copy-link"
import { track } from "@/lib/analytics"

/** Read-only link field + Copy Link button (+ system share sheet where the browser offers one). */
export function CopyLinkRow({ link, source }: { link: string; source: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle")
  const inputRef = useRef<HTMLInputElement>(null)
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function"

  const onCopy = async () => {
    track("copy_link_clicked", { source })
    const ok = await copyText(link)
    if (ok) {
      setState("copied")
      setTimeout(() => setState("idle"), 2500)
    } else {
      // Nothing worked: select the text so the user can long-press / use the system Copy.
      setState("manual")
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }

  const onShare = async () => {
    try {
      await navigator.share({ title: "FitTracker", url: link })
    } catch {
      /* user cancelled or unsupported */
    }
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          ref={inputRef}
          readOnly
          value={link}
          aria-label="FitTracker link"
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/80"
        />
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-black hover:opacity-90"
        >
          {state === "copied" ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {state === "copied" ? "Copied" : "Copy Link"}
        </button>
      </div>
      <p className="mt-2 min-h-[1.25rem] text-xs text-white/55" role="status" aria-live="polite">
        {state === "copied" && "Link copied. Paste it into Safari, Chrome or your preferred browser."}
        {state === "manual" && "Couldn't copy automatically. Press and hold the link above, then choose Copy."}
      </p>
      {canShare && (
        <button type="button" onClick={onShare} className="mt-1 inline-flex items-center gap-2 text-xs text-white/60 underline-offset-4 hover:text-white hover:underline">
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" /> Share link…
        </button>
      )}
    </div>
  )
}
