const KEEP_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref"]

/**
 * Absolute URL to hand to an external browser. Keeps campaign parameters so attribution survives
 * the hop out of an in-app browser. Client only.
 */
export function buildExternalLink(target = "/sign-in"): string {
  if (typeof window === "undefined") return target
  const url = new URL(target, window.location.origin)
  const current = new URLSearchParams(window.location.search)
  for (const key of KEEP_PARAMS) {
    const v = current.get(key)
    if (v && !url.searchParams.has(key)) url.searchParams.set(key, v)
  }
  return url.toString()
}

/**
 * Copies text with progressively more compatible fallbacks (embedded WebViews often lack the
 * async Clipboard API). Resolves false if nothing worked so the UI can ask the user to copy manually.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement("textarea")
    ta.value = text
    ta.setAttribute("readonly", "")
    ta.style.position = "fixed"
    ta.style.top = "0"
    ta.style.opacity = "0"
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    ta.setSelectionRange(0, text.length)
    const ok = document.execCommand("copy")
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}
