"use client"

import { useInstall } from "@/components/install/install-provider"

/** Opens the manual iPhone/Android install instructions. Instructions only: it never claims to install. */
export function InstallGuideButton({ source, children, className }: { source: string; children: React.ReactNode; className?: string }) {
  const { openInstallGuide } = useInstall()
  return (
    <button type="button" onClick={() => openInstallGuide(source)} className={className}>
      {children}
    </button>
  )
}
