/**
 * Centralised, best-effort platform detection. Pure (no browser globals) so it can be unit-tested
 * and is safe to import anywhere. Browser inputs are gathered by readPlatformInput() (client only).
 *
 * All detection here is heuristic. Never use it to block access: when anything is unknown the
 * product must still work as a normal website.
 */

export type DeviceKind = "iphone" | "ipad" | "android" | "desktop" | "unknown"
export type BrowserKind = "safari" | "chrome" | "firefox" | "edge" | "other"

export interface PlatformInput {
  userAgent: string
  maxTouchPoints?: number
  /** navigator.standalone (iOS) */
  standaloneFlag?: boolean
  /** matchMedia("(display-mode: standalone)").matches */
  displayModeStandalone?: boolean
  /** window.Capacitor.isNativePlatform() */
  capacitorNative?: boolean
}

export interface PlatformInfo {
  /** false during SSR / first client render; true once detection has run in the browser */
  ready: boolean
  device: DeviceKind
  isIOS: boolean
  isAndroid: boolean
  browser: BrowserKind
  /** Running inside the Capacitor Android app */
  isNativeApp: boolean
  /** Running as an installed PWA (standalone display mode) */
  isStandalone: boolean
  /** Likely an embedded in-app browser / WebView (best effort) */
  isInAppBrowser: boolean
  inAppName: string | null
  /** In-app browsers that Google OAuth is likely to refuse. Treat as a hint, never a block. */
  likelyAuthRestricted: boolean
}

export const UNKNOWN_PLATFORM: PlatformInfo = {
  ready: false,
  device: "unknown",
  isIOS: false,
  isAndroid: false,
  browser: "other",
  isNativeApp: false,
  isStandalone: false,
  isInAppBrowser: false,
  inAppName: null,
  likelyAuthRestricted: false,
}

// Apps whose embedded browser is a WebView that Google OAuth is known to reject.
const IN_APP_TOKENS: [RegExp, string][] = [
  [/Instagram/i, "Instagram"],
  [/FB_IAB\/MESSENGER|Messenger/i, "Messenger"],
  [/FBAN|FBAV|FB_IAB|FBIOS/i, "Facebook"],
  [/musical_ly|TikTok|BytedanceWebview|trill/i, "TikTok"],
  [/LinkedInApp/i, "LinkedIn"],
  [/Snapchat/i, "Snapchat"],
  [/\bLine\//i, "LINE"],
  [/MicroMessenger/i, "WeChat"],
  [/KAKAOTALK/i, "KakaoTalk"],
]

export function detectPlatform(input: PlatformInput): PlatformInfo {
  const ua = input.userAgent ?? ""
  const touch = input.maxTouchPoints ?? 0

  const isIphone = /iPhone|iPod/.test(ua)
  // iPadOS 13+ reports a desktop Mac user agent; the touch screen gives it away.
  const isIpad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1)
  const isIOS = isIphone || isIpad
  const isAndroid = /Android/i.test(ua)

  const isNativeApp = input.capacitorNative === true
  const isStandalone = !isNativeApp && (input.displayModeStandalone === true || input.standaloneFlag === true)

  let browser: BrowserKind = "other"
  if (/EdgiOS|EdgA|Edg\//.test(ua)) browser = "edge"
  else if (/FxiOS|Firefox/.test(ua)) browser = "firefox"
  else if (/CriOS|Chrome\//.test(ua)) browser = "chrome"
  else if (/Safari\//.test(ua) && /Version\//.test(ua)) browser = "safari"

  let inAppName: string | null = null
  for (const [re, name] of IN_APP_TOKENS) {
    if (re.test(ua)) {
      inAppName = name
      break
    }
  }

  let structuralWebView = false
  if (!isNativeApp && !isStandalone) {
    // Android WebView carries "; wv)".
    if (isAndroid && /;\s*wv\)/.test(ua)) structuralWebView = true
    // iOS WKWebView user agents omit the "Safari/" token that real browsers include.
    if (isIOS && /AppleWebKit/.test(ua) && !/Safari\//.test(ua)) structuralWebView = true
  }

  const isInAppBrowser = !isNativeApp && !isStandalone && (inAppName !== null || structuralWebView)

  const device: DeviceKind = isIphone ? "iphone" : isIpad ? "ipad" : isAndroid ? "android" : ua ? "desktop" : "unknown"

  return {
    ready: true,
    device,
    isIOS,
    isAndroid,
    browser,
    isNativeApp,
    isStandalone,
    isInAppBrowser,
    inAppName,
    likelyAuthRestricted: isInAppBrowser,
  }
}

/** Collects raw browser signals. Client only: returns null on the server. */
export function readPlatformInput(): PlatformInput | null {
  if (typeof window === "undefined" || typeof navigator === "undefined") return null
  let displayModeStandalone = false
  try {
    displayModeStandalone = window.matchMedia?.("(display-mode: standalone)").matches === true
  } catch {
    /* ignore */
  }
  let capacitorNative = false
  try {
    const cap = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor
    capacitorNative = typeof cap?.isNativePlatform === "function" && cap.isNativePlatform() === true
  } catch {
    /* ignore */
  }
  return {
    userAgent: navigator.userAgent,
    maxTouchPoints: navigator.maxTouchPoints,
    standaloneFlag: (navigator as Navigator & { standalone?: boolean }).standalone === true,
    displayModeStandalone,
    capacitorNative,
  }
}

export function detectPlatformFromBrowser(): PlatformInfo {
  const input = readPlatformInput()
  return input ? detectPlatform(input) : UNKNOWN_PLATFORM
}
