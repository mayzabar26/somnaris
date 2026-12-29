import type { CSSProperties } from 'react'

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t

export const smoothstep = (t: number): number => {
  const x = clamp(t, 0, 1)
  return x * x * (3 - 2 * x)
}

/** Type helper for passing CSS custom properties through React's style prop. */
export const cssVars = (vars: Record<string, string | number>): CSSProperties =>
  vars as CSSProperties
