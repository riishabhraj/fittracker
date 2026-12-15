/** Fire-and-forget analytics tracking. Never throws. */
export function track(event: string, properties?: Record<string, string | number | boolean | null>) {
  if (typeof window === "undefined") return
  try {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, properties }),
      // keepalive lets click events complete even if the page navigates away right after
      keepalive: true,
    }).catch(() => {})
  } catch {
    /* never throw from analytics */
  }
}
