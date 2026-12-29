import { useEffect } from 'react'
import type { MoodId } from './moods'
import { COLOR_VAR, THEMES, type ThemeColors, type ThemeNums, type ThemeSpec } from './themes'

export interface DayAnchor {
  mood: MoodId
  section: string
  /** Anchor position inside the section, as a fraction of its height. */
  frac: number
}

/**
 * Keyframes of the day journey. Each anchor marks the scroll position where
 * the palette settles on its mood; between anchors the theme is interpolated.
 */
export const DAY_ANCHORS: DayAnchor[] = [
  { mood: 'morning', section: 'home', frac: 0 },
  { mood: 'daylight', section: 'about', frac: 0 },
  { mood: 'afternoon', section: 'approach', frac: 0 },
  { mood: 'golden', section: 'journey', frac: 0.08 },
  { mood: 'sunset', section: 'journey', frac: 0.7 },
  { mood: 'twilight', section: 'why', frac: 0 },
  { mood: 'evening', section: 'testimonials', frac: 0 },
  { mood: 'night', section: 'contact', frac: 0 },
]

export interface DaySnapshot {
  /** Active navigation id derived from the section under the reading line. */
  nav: string
  mood: MoodId
  clock: string
}

export function formatClock(minutes: number): string {
  const rounded = Math.round(minutes / 15) * 15
  const h = Math.floor(rounded / 60) % 24
  const m = rounded % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

let snapshot: DaySnapshot = {
  nav: 'home',
  mood: 'morning',
  clock: formatClock(THEMES.morning.nums.clock),
}
const listeners = new Set<() => void>()

export function subscribeDayCycle(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getDaySnapshot(): DaySnapshot {
  return snapshot
}

function publish(patch: Partial<DaySnapshot>): void {
  const next = { ...snapshot, ...patch }
  if (next.nav === snapshot.nav && next.mood === snapshot.mood && next.clock === snapshot.clock) return
  snapshot = next
  for (const listener of listeners) listener()
}

type ColorKey = keyof ThemeColors
type ColorTuple = [number, number, number, number]

const COLOR_KEYS = Object.keys(THEMES.morning.colors) as ColorKey[]
const NUM_KEYS = Object.keys(THEMES.morning.nums) as (keyof ThemeNums)[]
const SMOOTHING = 3.4

interface ThemeState {
  colors: Record<ColorKey, ColorTuple>
  nums: ThemeNums
}

function stateFromSpec(spec: ThemeSpec): ThemeState {
  const colors = {} as Record<ColorKey, ColorTuple>
  for (const key of COLOR_KEYS) {
    const c = spec.colors[key]
    colors[key] = [c[0], c[1], c[2], c[3]]
  }
  return { colors, nums: { ...spec.nums } }
}

function blendInto(out: ThemeState, a: ThemeSpec, b: ThemeSpec, t: number): void {
  for (const key of COLOR_KEYS) {
    const ca = a.colors[key]
    const cb = b.colors[key]
    const co = out.colors[key]
    co[0] = ca[0] + (cb[0] - ca[0]) * t
    co[1] = ca[1] + (cb[1] - ca[1]) * t
    co[2] = ca[2] + (cb[2] - ca[2]) * t
    co[3] = ca[3] + (cb[3] - ca[3]) * t
  }
  for (const key of NUM_KEYS) {
    out.nums[key] = a.nums[key] + (b.nums[key] - a.nums[key]) * t
  }
}

function copyState(out: ThemeState, src: ThemeState): void {
  for (const key of COLOR_KEYS) {
    const co = out.colors[key]
    const cs = src.colors[key]
    co[0] = cs[0]
    co[1] = cs[1]
    co[2] = cs[2]
    co[3] = cs[3]
  }
  for (const key of NUM_KEYS) out.nums[key] = src.nums[key]
}

function applyState(root: HTMLElement, state: ThemeState): void {
  const style = root.style
  for (const key of COLOR_KEYS) {
    const c = state.colors[key]
    style.setProperty(
      COLOR_VAR[key],
      `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${c[3].toFixed(3)})`,
    )
  }
  style.setProperty('--n-stars', state.nums.stars.toFixed(3))
  style.setProperty('--n-clouds', state.nums.clouds.toFixed(3))
  style.setProperty('--n-sun', state.nums.sun.toFixed(3))
  style.setProperty('--dial-angle', `${state.nums.dial.toFixed(2)}deg`)
}

interface ResolvedTheme {
  state: ThemeState
  fracIndex: number
}

/**
 * Drives the day-to-night palette from scroll position.
 * - Interpolates between palette anchors with smoothstep easing.
 * - Eases toward the target with exponential smoothing for a cinematic feel.
 * - Respects prefers-reduced-motion by snapping without smoothing.
 */
export function useDayCycleEngine(reduced: boolean): void {
  useEffect(() => {
    const root = document.documentElement
    const current = stateFromSpec(THEMES.morning)
    const target = stateFromSpec(THEMES.morning)

    let anchorPos: number[] = []
    let navSections: { el: HTMLElement; nav: string }[] = []
    let raf = 0
    let lastTime = 0
    let lastScrollVar = -1

    const measure = () => {
      const vh = window.innerHeight || 1
      const lead = vh * 0.16
      const positions: number[] = []
      DAY_ANCHORS.forEach((anchor, index) => {
        const el = document.getElementById(anchor.section)
        if (!el) {
          positions.push(index === 0 ? 0 : (positions[index - 1] ?? 0) + 1)
          return
        }
        const rect = el.getBoundingClientRect()
        const top = rect.top + window.scrollY
        let pos = Math.max(0, top + anchor.frac * rect.height - lead)
        if (index === 0) pos = 0
        else pos = Math.max(pos, positions[index - 1] + 1)
        positions.push(pos)
      })
      anchorPos = positions
      navSections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-section]'))
        .map((el) => ({ el, nav: el.dataset.navSection ?? '' }))
        .filter((item) => item.nav.length > 0)
    }

    const resolve = (scrollY: number): ResolvedTheme => {
      const last = DAY_ANCHORS.length - 1
      if (anchorPos.length !== DAY_ANCHORS.length || scrollY <= anchorPos[0]) {
        blendInto(target, THEMES[DAY_ANCHORS[0].mood], THEMES[DAY_ANCHORS[0].mood], 0)
        return { state: target, fracIndex: 0 }
      }
      if (scrollY >= anchorPos[last]) {
        blendInto(target, THEMES[DAY_ANCHORS[last].mood], THEMES[DAY_ANCHORS[last].mood], 0)
        return { state: target, fracIndex: last }
      }
      let i = 0
      while (i < last - 1 && scrollY > anchorPos[i + 1]) i++
      const span = anchorPos[i + 1] - anchorPos[i]
      const raw = span <= 0 ? 1 : (scrollY - anchorPos[i]) / span
      const t = raw * raw * (3 - 2 * raw)
      blendInto(target, THEMES[DAY_ANCHORS[i].mood], THEMES[DAY_ANCHORS[i + 1].mood], t)
      return { state: target, fracIndex: i + t }
    }

    const computeNav = (scrollY: number): string => {
      const vh = window.innerHeight || 1
      const line = scrollY + vh * 0.38
      let active = navSections[0]?.nav ?? 'home'
      for (const item of navSections) {
        const top = item.el.getBoundingClientRect().top + window.scrollY
        if (top <= line) active = item.nav
      }
      return active
    }

    const updateSnapshot = (scrollY: number, fracIndex: number, clockMinutes: number) => {
      const index = Math.min(DAY_ANCHORS.length - 1, Math.max(0, Math.round(fracIndex)))
      publish({
        nav: computeNav(scrollY),
        mood: DAY_ANCHORS[index].mood,
        clock: formatClock(clockMinutes),
      })
    }

    const tick = (now: number) => {
      raf = 0
      const scrollY = window.scrollY
      const result = resolve(scrollY)
      const dt = lastTime ? Math.min(0.06, (now - lastTime) / 1000) : 1 / 60
      lastTime = now

      const k = reduced ? 1 : 1 - Math.exp(-dt * SMOOTHING)
      let colorDelta = 0
      for (const key of COLOR_KEYS) {
        const ct = result.state.colors[key]
        const cc = current.colors[key]
        for (let ch = 0; ch < 4; ch++) {
          const diff = ct[ch] - cc[ch]
          cc[ch] += diff * k
          colorDelta = Math.max(colorDelta, Math.abs(diff))
        }
      }
      let numDelta = 0
      for (const key of NUM_KEYS) {
        const diff = result.state.nums[key] - current.nums[key]
        current.nums[key] += diff * k
        numDelta = Math.max(numDelta, Math.abs(diff))
      }

      const settled = colorDelta < 0.3 && numDelta < 0.05
      if (settled) copyState(current, result.state)
      applyState(root, current)
      updateSnapshot(scrollY, result.fracIndex, result.state.nums.clock)

      if (!settled) raf = requestAnimationFrame(tick)
    }

    const requestTick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      if (!reduced) {
        const y = Math.round(window.scrollY)
        if (y !== lastScrollVar) {
          lastScrollVar = y
          root.style.setProperty('--scroll', String(y))
        }
      }
      requestTick()
    }

    const onResize = () => {
      lastTime = 0
      measure()
      requestTick()
    }

    measure()

    // Snap immediately on mount so a reload mid-page starts on the right palette.
    const initial = resolve(window.scrollY)
    copyState(current, initial.state)
    applyState(root, current)
    updateSnapshot(window.scrollY, initial.fracIndex, initial.state.nums.clock)
    if (!reduced) {
      const y = Math.round(window.scrollY)
      lastScrollVar = y
      root.style.setProperty('--scroll', String(y))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    const observer = new ResizeObserver(() => {
      measure()
      requestTick()
    })
    observer.observe(document.body)

    let cancelled = false
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return
        measure()
        requestTick()
      })
    }

    return () => {
      cancelled = true
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      observer.disconnect()
    }
  }, [reduced])
}
