"use client"

import type { ReactNode } from "react"
import { track } from "@/lib/analytics"

/** External link that records a lightweight click event. */
export function TrackedExternalLink({
  href,
  event,
  source,
  className,
  children,
}: {
  href: string
  event: string
  source: string
  className?: string
  children: ReactNode
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={() => track(event, { source })}>
      {children}
    </a>
  )
}
