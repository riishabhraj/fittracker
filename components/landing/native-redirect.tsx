"use client"

import { useEffect } from "react"
import { Capacitor } from "@capacitor/core"

/**
 * The Android app (Capacitor) and installed PWAs open "/". For logged-out users
 * "/" now serves this marketing page, so send app contexts straight to /sign-in
 * exactly as before. Browsers (including Instagram/in-app browsers) keep the landing page.
 *
 * Detection is by Capacitor's own bridge / display-mode, not User-Agent sniffing,
 * because Android in-app browsers also use WebView user agents.
 */
export const NATIVE_REDIRECT_INLINE = `(function(){try{var c=window.Capacitor;var n=c&&typeof c.isNativePlatform==="function"&&c.isNativePlatform();var s=(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true;if(n||s){window.location.replace("/sign-in");}}catch(e){}})();`

export function NativeRedirect() {
  useEffect(() => {
    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true
    if (Capacitor.isNativePlatform() || standalone) {
      window.location.replace("/sign-in")
    }
  }, [])
  return null
}
