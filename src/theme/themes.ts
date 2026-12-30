import type { MoodId } from './moods'

export type Rgba = readonly [number, number, number, number]

const hex = (value: string, alpha = 1): Rgba => {
  const raw = value.replace('#', '')
  return [
    parseInt(raw.slice(0, 2), 16),
    parseInt(raw.slice(2, 4), 16),
    parseInt(raw.slice(4, 6), 16),
    alpha,
  ]
}

const rgba = (r: number, g: number, b: number, a: number): Rgba => [r, g, b, a]

export interface ThemeColors {
  bg: Rgba
  bgAlt: Rgba
  text: Rgba
  soft: Rgba
  accent: Rgba
  accentText: Rgba
  accent2: Rgba
  surface: Rgba
  surfaceStrong: Rgba
  line: Rgba
  btnBg: Rgba
  btnText: Rgba
  glowA: Rgba
  glowB: Rgba
  shadow: Rgba
}

export interface ThemeNums {
  stars: number
  clouds: number
  sun: number
  /** Position of the day dial orb, degrees clockwise from upright (-135..135). */
  dial: number
  /** Virtual day clock in minutes since midnight. */
  clock: number
}

export interface ThemeSpec {
  colors: ThemeColors
  nums: ThemeNums
}

export const COLOR_VAR: Record<keyof ThemeColors, string> = {
  bg: '--bg',
  bgAlt: '--bg-alt',
  text: '--text',
  soft: '--soft',
  accent: '--accent',
  accentText: '--accent-text',
  accent2: '--accent-2',
  surface: '--surface',
  surfaceStrong: '--surface-strong',
  line: '--line',
  btnBg: '--btn-bg',
  btnText: '--btn-text',
  glowA: '--glow-a',
  glowB: '--glow-b',
  shadow: '--shadow',
}

export const THEMES: Record<MoodId, ThemeSpec> = {
  morning: {
    colors: {
      bg: hex('#FBF1F3'),
      bgAlt: hex('#F6D9E0'),
      text: hex('#33203A'),
      soft: hex('#6B4E70'),
      accent: hex('#7B3FA8'),
      accentText: hex('#5E2A8F'),
      accent2: hex('#EE8A9F'),
      surface: rgba(255, 250, 252, 0.62),
      surfaceStrong: rgba(255, 250, 252, 0.92),
      line: rgba(51, 32, 58, 0.14),
      btnBg: hex('#33203A'),
      btnText: hex('#FFF5F7'),
      glowA: rgba(238, 138, 159, 0.42),
      glowB: rgba(196, 168, 240, 0.45),
      shadow: rgba(51, 32, 58, 0.22),
    },
    nums: { stars: 0, clouds: 0.55, sun: 1, dial: -135, clock: 402 },
  },
  daylight: {
    colors: {
      bg: hex('#F1F1FA'),
      bgAlt: hex('#DEDFF5'),
      text: hex('#23213F'),
      soft: hex('#55537A'),
      accent: hex('#6D45B5'),
      accentText: hex('#56319A'),
      accent2: hex('#E98AA6'),
      surface: rgba(255, 255, 255, 0.6),
      surfaceStrong: rgba(255, 255, 255, 0.9),
      line: rgba(35, 33, 63, 0.13),
      btnBg: hex('#23213F'),
      btnText: hex('#F5F5FC'),
      glowA: rgba(176, 166, 240, 0.5),
      glowB: rgba(244, 190, 210, 0.5),
      shadow: rgba(35, 33, 63, 0.2),
    },
    nums: { stars: 0, clouds: 0.9, sun: 0.85, dial: -45, clock: 615 },
  },
  afternoon: {
    colors: {
      bg: hex('#F3EFF8'),
      bgAlt: hex('#DDD3F1'),
      text: hex('#2A2340'),
      soft: hex('#5A5178'),
      accent: hex('#7C48B0'),
      accentText: hex('#5F3394'),
      accent2: hex('#E48AA6'),
      surface: rgba(255, 253, 255, 0.58),
      surfaceStrong: rgba(255, 253, 255, 0.88),
      line: rgba(42, 35, 64, 0.14),
      btnBg: hex('#2A2340'),
      btnText: hex('#F8F5FD'),
      glowA: rgba(200, 180, 245, 0.5),
      glowB: rgba(248, 196, 206, 0.48),
      shadow: rgba(42, 35, 64, 0.2),
    },
    nums: { stars: 0, clouds: 1, sun: 0.9, dial: -12, clock: 870 },
  },
  golden: {
    colors: {
      bg: hex('#F8E7E4'),
      bgAlt: hex('#F3CBC9'),
      text: hex('#3A2333'),
      soft: hex('#6E4C63'),
      accent: hex('#9A4A9E'),
      accentText: hex('#7A3282'),
      accent2: hex('#F29B8E'),
      surface: rgba(255, 248, 246, 0.56),
      surfaceStrong: rgba(255, 248, 246, 0.88),
      line: rgba(58, 35, 51, 0.15),
      btnBg: hex('#3A2333'),
      btnText: hex('#FFF5F3'),
      glowA: rgba(244, 160, 158, 0.55),
      glowB: rgba(200, 150, 235, 0.42),
      shadow: rgba(58, 35, 51, 0.24),
    },
    nums: { stars: 0, clouds: 0.6, sun: 1, dial: 12, clock: 1030 },
  },
  sunset: {
    colors: {
      bg: hex('#EFC8DA'),
      bgAlt: hex('#DAA6D2'),
      text: hex('#331F3C'),
      soft: hex('#61426B'),
      accent: hex('#8A46AC'),
      accentText: hex('#6B2C8E'),
      accent2: hex('#F48FA6'),
      surface: rgba(255, 243, 248, 0.52),
      surfaceStrong: rgba(255, 243, 248, 0.86),
      line: rgba(51, 31, 60, 0.16),
      btnBg: hex('#331F3C'),
      btnText: hex('#FFF2F7'),
      glowA: rgba(244, 143, 166, 0.55),
      glowB: rgba(150, 110, 215, 0.45),
      shadow: rgba(51, 31, 60, 0.26),
    },
    nums: { stars: 0.14, clouds: 0.32, sun: 0.95, dial: 45, clock: 1125 },
  },
  twilight: {
    colors: {
      bg: hex('#443A78'),
      bgAlt: hex('#64488A'),
      text: hex('#F7EEF7'),
      soft: hex('#D4C5E6'),
      accent: hex('#F79BB0'),
      accentText: hex('#FBB3C3'),
      accent2: hex('#B9A2F2'),
      surface: rgba(255, 255, 255, 0.09),
      surfaceStrong: rgba(255, 255, 255, 0.14),
      line: rgba(255, 255, 255, 0.18),
      btnBg: hex('#F7EEF7'),
      btnText: hex('#2A2050'),
      glowA: rgba(200, 150, 255, 0.35),
      glowB: rgba(245, 144, 168, 0.32),
      shadow: rgba(0, 0, 0, 0.45),
    },
    nums: { stars: 0.55, clouds: 0.1, sun: 0.22, dial: 92, clock: 1180 },
  },
  evening: {
    colors: {
      bg: hex('#282358'),
      bgAlt: hex('#3C2F72'),
      text: hex('#F5EEF7'),
      soft: hex('#BCB4DA'),
      accent: hex('#F79BB0'),
      accentText: hex('#FBB3C3'),
      accent2: hex('#A490EC'),
      surface: rgba(255, 255, 255, 0.07),
      surfaceStrong: rgba(255, 255, 255, 0.12),
      line: rgba(255, 255, 255, 0.15),
      btnBg: hex('#F5EEF7'),
      btnText: hex('#1E1A44'),
      glowA: rgba(150, 130, 255, 0.28),
      glowB: rgba(245, 144, 168, 0.22),
      shadow: rgba(0, 0, 0, 0.5),
    },
    nums: { stars: 0.85, clouds: 0, sun: 0, dial: 118, clock: 1265 },
  },
  night: {
    colors: {
      bg: hex('#121033'),
      bgAlt: hex('#211A52'),
      text: hex('#F4EEF7'),
      soft: hex('#AEABD0'),
      accent: hex('#F598AE'),
      accentText: hex('#FBB3C3'),
      accent2: hex('#8F7CE6'),
      surface: rgba(255, 255, 255, 0.05),
      surfaceStrong: rgba(255, 255, 255, 0.1),
      line: rgba(255, 255, 255, 0.14),
      btnBg: hex('#F4EEF7'),
      btnText: hex('#141233'),
      glowA: rgba(245, 152, 174, 0.22),
      glowB: rgba(120, 105, 225, 0.28),
      shadow: rgba(0, 0, 0, 0.55),
    },
    nums: { stars: 1, clouds: 0, sun: 0, dial: 135, clock: 1350 },
  },
}
