import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import connectDB from "@/lib/mongoose"
import { AnalyticsEvent } from "@/lib/models/analytics"

// This endpoint accepts anonymous traffic (landing page), so it is deliberately narrow:
// known event names only, small primitive properties only, size-capped, best-effort rate limited.
const ALLOWED_EVENTS = new Set([
  // upgrade funnel (existing)
  "upgrade_modal_shown", "upgrade_clicked", "upgrade_success",
  // landing / install / auth-entry
  "landing_viewed", "get_started_clicked", "inapp_guidance_shown", "inapp_continue_anyway",
  "copy_link_clicked", "ios_install_opened", "android_install_instructions_opened",
  "install_prompt_accepted", "install_prompt_dismissed", "app_installed",
  "install_banner_shown", "install_banner_dismissed",
  "play_store_clicked", "standalone_launched", "session_started",
])
const MAX_BODY_BYTES = 2048
const MAX_PROPS = 10
const MAX_STRING = 100

// Best-effort per-instance limiter (serverless instances do not share memory): protects against casual abuse.
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 60
const hits = new Map<string, { n: number; reset: number }>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const rec = hits.get(ip)
  if (!rec || rec.reset < now) {
    if (hits.size > 5000) hits.clear()
    hits.set(ip, { n: 1, reset: now + WINDOW_MS })
    return false
  }
  rec.n += 1
  return rec.n > MAX_PER_WINDOW
}

function cleanProps(input: unknown): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {}
  if (!input || typeof input !== "object" || Array.isArray(input)) return out
  for (const [k, v] of Object.entries(input as Record<string, unknown>).slice(0, MAX_PROPS)) {
    if (k.length > 40) continue
    if (typeof v === "string") out[k] = v.slice(0, MAX_STRING)
    else if (typeof v === "number" && Number.isFinite(v)) out[k] = v
    else if (typeof v === "boolean") out[k] = v
  }
  return out
}

export async function POST(req: NextRequest) {
  const raw = await req.text().catch(() => "")
  if (raw.length > MAX_BODY_BYTES) return NextResponse.json({ ok: false }, { status: 413 })

  let body: { event?: unknown; properties?: unknown }
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const event = body?.event
  if (typeof event !== "string") return NextResponse.json({ ok: false }, { status: 400 })
  // Unknown events are dropped silently (never an error the client could retry on).
  if (!ALLOWED_EVENTS.has(event)) return NextResponse.json({ ok: true })

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (rateLimited(ip)) return NextResponse.json({ ok: false }, { status: 429 })

  try {
    const session = await auth()
    await connectDB()
    await AnalyticsEvent.create({
      userId: session?.user?.id ?? null,
      event,
      properties: cleanProps(body.properties),
    })
  } catch (err) {
    // Never fail the client over analytics
    console.error("Analytics write error:", err)
  }

  return NextResponse.json({ ok: true })
}
