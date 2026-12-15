// Run: npm test   (Node's built-in test runner; no extra dependencies)
import test from "node:test"
import assert from "node:assert/strict"
import { detectPlatform } from "../lib/platform.ts"

const UA = {
  iphoneSafari: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1",
  iphoneChrome: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/123.0.6312.52 Mobile/15E148 Safari/604.1",
  iphoneInstagram: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/21E236 Instagram 330.0.1.19.108 (iPhone14,5; iOS 17_4; en_US; en; scale=3.00; 1170x2532; 600000000)",
  iphoneFacebook: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/21E236 [FBAN/FBIOS;FBAV/450.0.0.38.108;FBBV/561;FBDV/iPhone14,5;FBMD/iPhone;FBSN/iOS;FBSV/17.4;FBSS/3;FBID/phone;FBLC/en_US]",
  iphoneBareWebView: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/21E236",
  iphoneStandalone: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148",
  ipadDesktopUa: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
  macSafari: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
  androidChrome: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36",
  androidWebView: "Mozilla/5.0 (Linux; Android 13; Pixel 7 Build/TQ3A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Mobile Safari/537.36",
  androidInstagram: "Mozilla/5.0 (Linux; Android 13; SM-S918B Build/TP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0.0.0 Mobile Safari/537.36 Instagram 330.0.0.38.90 Android (33/13; 480dpi; 1080x2340; samsung; SM-S918B; dm3q; qcom; en_US)",
  androidTikTok: "Mozilla/5.0 (Linux; Android 13; SM-A546B Build/TP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0.0.0 Mobile Safari/537.36 musical_ly_2023 BytedanceWebview/d8a21c6",
  windowsChrome: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  windowsEdge: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 Edg/124.0.0.0",
  firefox: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:125.0) Gecko/20100101 Firefox/125.0",
}

test("iPhone Safari: iOS, normal browser, not restricted", () => {
  const p = detectPlatform({ userAgent: UA.iphoneSafari })
  assert.equal(p.device, "iphone"); assert.equal(p.browser, "safari")
  assert.equal(p.isInAppBrowser, false); assert.equal(p.likelyAuthRestricted, false)
})
test("iPhone Chrome is not an in-app browser", () => {
  const p = detectPlatform({ userAgent: UA.iphoneChrome })
  assert.equal(p.isIOS, true); assert.equal(p.browser, "chrome"); assert.equal(p.isInAppBrowser, false)
})
test("Instagram and Facebook on iOS are flagged by name", () => {
  const ig = detectPlatform({ userAgent: UA.iphoneInstagram })
  assert.equal(ig.isInAppBrowser, true); assert.equal(ig.inAppName, "Instagram"); assert.equal(ig.likelyAuthRestricted, true)
  const fb = detectPlatform({ userAgent: UA.iphoneFacebook })
  assert.equal(fb.isInAppBrowser, true); assert.equal(fb.inAppName, "Facebook")
})
test("Unknown iOS WebView (no Safari token) is flagged structurally", () => {
  const p = detectPlatform({ userAgent: UA.iphoneBareWebView })
  assert.equal(p.isInAppBrowser, true); assert.equal(p.inAppName, null)
})
test("iOS standalone PWA (also lacks Safari token) is NOT an in-app browser", () => {
  const p = detectPlatform({ userAgent: UA.iphoneStandalone, standaloneFlag: true })
  assert.equal(p.isStandalone, true); assert.equal(p.isInAppBrowser, false); assert.equal(p.likelyAuthRestricted, false)
})
test("iPadOS desktop-style UA is an iPad only when it has a touch screen", () => {
  assert.equal(detectPlatform({ userAgent: UA.ipadDesktopUa, maxTouchPoints: 5 }).device, "ipad")
  assert.equal(detectPlatform({ userAgent: UA.macSafari, maxTouchPoints: 0 }).device, "desktop")
})
test("Android Chrome is a normal browser; plain WebView and in-app apps are flagged", () => {
  assert.equal(detectPlatform({ userAgent: UA.androidChrome }).isInAppBrowser, false)
  assert.equal(detectPlatform({ userAgent: UA.androidWebView }).isInAppBrowser, true)
  assert.equal(detectPlatform({ userAgent: UA.androidInstagram }).inAppName, "Instagram")
  assert.equal(detectPlatform({ userAgent: UA.androidTikTok }).inAppName, "TikTok")
})
test("Capacitor native app is never treated as an in-app browser, even with a WebView UA", () => {
  const p = detectPlatform({ userAgent: UA.androidWebView, capacitorNative: true })
  assert.equal(p.isNativeApp, true); assert.equal(p.isInAppBrowser, false); assert.equal(p.likelyAuthRestricted, false)
})
test("Installed PWA (display-mode standalone) is detected", () => {
  const p = detectPlatform({ userAgent: UA.androidChrome, displayModeStandalone: true })
  assert.equal(p.isStandalone, true); assert.equal(p.isInAppBrowser, false)
})
test("Desktop browsers", () => {
  assert.equal(detectPlatform({ userAgent: UA.windowsChrome }).device, "desktop")
  assert.equal(detectPlatform({ userAgent: UA.windowsEdge }).browser, "edge")
  assert.equal(detectPlatform({ userAgent: UA.firefox }).browser, "firefox")
  assert.equal(detectPlatform({ userAgent: UA.windowsChrome }).isInAppBrowser, false)
})
test("Empty / unknown input degrades safely to a normal web experience", () => {
  const p = detectPlatform({ userAgent: "" })
  assert.equal(p.device, "unknown"); assert.equal(p.isInAppBrowser, false); assert.equal(p.likelyAuthRestricted, false)
})
