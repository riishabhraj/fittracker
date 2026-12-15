import { Flame, Trophy, Check, TrendingUp, Dumbbell } from "lucide-react"

/**
 * Coded, illustrative previews of FitTracker screens. All numbers are sample data.
 * Each preview is self-contained so it can be replaced by a real screenshot via <ProductShot src>.
 */

const ACCENT = "#AAFF00"

export function LogWorkoutPreview() {
  const rows = [
    { set: 1, kg: 80, reps: 8, done: true },
    { set: 2, kg: 80, reps: 8, done: true },
    { set: 3, kg: 82.5, reps: 6, done: false },
  ]
  return (
    <div className="space-y-3 p-4 text-left">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-white/40">Push Day</p>
          <p className="text-base font-bold text-white">Bench Press</p>
        </div>
        <span className="rounded-full px-2 py-1 text-[10px] font-semibold text-black" style={{ background: ACCENT }}>
          12:40
        </span>
      </div>
      <p className="text-xs text-white/50">Last time · 80 kg × 8</p>
      <div className="space-y-2">
        <div className="grid grid-cols-[1.5rem_1fr_1fr_1.5rem] gap-2 text-[10px] uppercase tracking-wider text-white/40">
          <span>Set</span><span>Kg</span><span>Reps</span><span />
        </div>
        {rows.map((r) => (
          <div key={r.set} className="grid grid-cols-[1.5rem_1fr_1fr_1.5rem] items-center gap-2">
            <span className="text-xs text-white/60">{r.set}</span>
            <span className="rounded-md bg-white/5 px-2 py-1.5 text-sm text-white">{r.kg}</span>
            <span className="rounded-md bg-white/5 px-2 py-1.5 text-sm text-white">{r.reps}</span>
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full ${r.done ? "text-black" : "border border-white/20"}`}
              style={r.done ? { background: ACCENT } : undefined}
            >
              {r.done && <Check className="h-3 w-3" aria-hidden="true" />}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs text-white" style={{ borderColor: `${ACCENT}55`, background: `${ACCENT}12` }}>
        <Trophy className="h-4 w-4" style={{ color: ACCENT }} aria-hidden="true" />
        New personal record — 80 kg × 8
      </div>
    </div>
  )
}

export function DashboardPreview() {
  const days = ["M", "T", "W", "T", "F", "S", "S"]
  const done = [true, true, false, true, true, false, false]
  return (
    <div className="space-y-4 p-6 text-left">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/50">Good morning</p>
          <p className="text-xl font-bold text-white">Your week at a glance</p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-white/5 px-3 py-1 text-sm text-white">
          <Flame className="h-4 w-4" style={{ color: ACCENT }} aria-hidden="true" /> 4 day streak
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          ["Workouts", "18"],
          ["Total volume", "42.6k kg"],
          ["Personal records", "7"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-[11px] text-white/45">{label}</p>
            <p className="text-lg font-bold text-white">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4">
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <span className="text-[11px] text-white/45">{d}</span>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-black ${done[i] ? "" : "border border-white/15 bg-transparent"}`}
              style={done[i] ? { background: ACCENT } : undefined}
            >
              {done[i] && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <Dumbbell className="h-5 w-5" style={{ color: ACCENT }} aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-white">Pull Day</p>
          <p className="text-xs text-white/45">6 exercises · saved template</p>
        </div>
      </div>
    </div>
  )
}

export function ProgressPreview() {
  const points = [52, 55, 54, 58, 60, 59, 63, 66, 65, 70]
  const max = 75
  const min = 45
  const w = 260
  const h = 110
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${(i / (points.length - 1)) * w},${h - ((p - min) / (max - min)) * h}`)
    .join(" ")
  return (
    <div className="space-y-3 p-5 text-left">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-white/40">Estimated 1RM</p>
          <p className="text-base font-bold text-white">Squat</p>
        </div>
        <span className="flex items-center gap-1 text-sm font-semibold" style={{ color: ACCENT }}>
          <TrendingUp className="h-4 w-4" aria-hidden="true" /> +18 kg
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-28 w-full" aria-hidden="true">
        <path d={`${path} L${w},${h} L0,${h} Z`} fill={`${ACCENT}18`} />
        <path d={path} fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="text-xs text-white/45">Last 10 sessions</p>
    </div>
  )
}

export function InsightPreview() {
  return (
    <div className="space-y-3 p-5 text-left">
      <p className="text-[11px] uppercase tracking-widest text-white/40">Training insight</p>
      <div className="rounded-xl border p-3" style={{ borderColor: `${ACCENT}55`, background: `${ACCENT}10` }}>
        <p className="text-sm font-semibold text-white">Possible plateau: Overhead Press</p>
        <p className="mt-1 text-xs leading-relaxed text-white/60">
          No increase in estimated strength across your last 4 sessions. Consider a deload or a small change in rep range.
        </p>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <p className="text-sm font-semibold text-white">Chest · Back · Legs</p>
        <p className="mt-1 text-xs text-white/50">Muscle-group volume over the last 30 days</p>
      </div>
    </div>
  )
}
