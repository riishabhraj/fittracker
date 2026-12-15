import Image from "next/image"
import type { ReactNode } from "react"

interface ProductShotProps {
  /** Replace the coded preview with a real screenshot / photo by passing a public path. */
  src?: string
  alt: string
  /** Illustrative coded preview, rendered when no `src` is provided. */
  children?: ReactNode
  frame?: "phone" | "window"
  className?: string
}

/**
 * Frame for product visuals. Swap `children` for `src` later (real screenshots or
 * photography) without touching any section layout.
 */
export function ProductShot({ src, alt, children, frame = "phone", className = "" }: ProductShotProps) {
  const content = src ? (
    <Image src={src} alt={alt} width={900} height={1800} className="h-auto w-full" />
  ) : (
    <div role="img" aria-label={alt} className="h-full w-full">
      {children}
    </div>
  )

  if (frame === "window") {
    return (
      <figure className={`overflow-hidden rounded-2xl border border-white/10 bg-[#141414] shadow-2xl shadow-black/50 ${className}`}>
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        {content}
      </figure>
    )
  }

  return (
    <figure className={`mx-auto w-full max-w-[300px] rounded-[2.25rem] border border-white/10 bg-[#141414] p-2.5 shadow-2xl shadow-black/60 ${className}`}>
      <div className="overflow-hidden rounded-[1.75rem] bg-[#0f0f0f]">{content}</div>
    </figure>
  )
}

export function IllustrativeNote() {
  return <p className="mt-3 text-center text-xs text-white/40">Illustrative data</p>
}
