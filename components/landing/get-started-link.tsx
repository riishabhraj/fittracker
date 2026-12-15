"use client"

import Link from "next/link"
import type { MouseEvent, ReactNode } from "react"
import { useInstall } from "@/components/install/install-provider"
import { track } from "@/lib/analytics"

/**
 * Link to the sign-in page. If the visitor is probably inside an embedded in-app browser (where
 * Google sign-in is likely to be refused) it first offers "continue in your browser" guidance,
 * with a "try anyway" escape. In every other case it is a normal link.
 */
export function GetStartedLink({
  href,
  source,
  className,
  children,
  onNavigate,
}: {
  href: string
  source: string
  className?: string
  children: ReactNode
  onNavigate?: () => void
}) {
  const { platform, openInAppDialog } = useInstall()

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    track("get_started_clicked", { source })
    onNavigate?.()
    const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0
    if (!modified && platform.likelyAuthRestricted && !platform.isNativeApp) {
      e.preventDefault()
      openInAppDialog({ target: href, mode: "restricted", continueHref: href, source })
    }
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  )
}
