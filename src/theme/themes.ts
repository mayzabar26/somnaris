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
      bg: hex('#FBF3E7'),
      bgAlt: hex('#F8DFC5'),
      text: hex('#3A2A21'),
      soft: hex('#755E4C'),
      accent: hex('#D8703F'),
      accentText: hex('#A64B26'),
      accent2: hex('#EFB45C'),
      surface: rgba(255, 251, 244, 0.6),
      surfaceStrong: rgba(255, 251, 244, 0.9),
      line: rgba(58, 42, 33, 0.13),
      btnBg: hex('#3A2A21'),
      btnText: hex('#FFF6EA'),
      glowA: rgba(255, 186, 112, 0.55),
      glowB: rgba(255, 228, 172, 0.5),
      shadow: rgba(58, 42, 33, 0.22),
    },
    nums: { stars: 0, clouds: 0.55, sun: 1, dial: -135, clock: 402 },
  },
  daylight: {
    colors: {
      bg: hex('#EEF5F4'),
      bgAlt: hex('#D9ECF1'),
      text: hex('#1D353F'),
      soft: hex('#48646F'),
      accent: hex('#2E8592'),
      accentText: hex('#1B6470'),
      accent2: hex('#E7C386'),
      surface: rgba(255, 255, 255, 0.58),
      surfaceStrong: rgba(255, 255, 255, 0.88),
      line: rgba(29, 53, 63, 0.13),
      btnBg: hex('#1D353F'),
      btnText: hex('#F4FAFA'),
      glowA: rgba(150, 212, 235, 0.5),
      glowB: rgba(255, 244, 205, 0.55),
      shadow: rgba(29, 53, 63, 0.2),
    },
    nums: { stars: 0, clouds: 0.9, sun: 0.85, dial: -45, clock: 615 },
  },
  afternoon: {
    colors: {
      bg: hex('#F0F2E5'),
      bgAlt: hex('#D3E6DC'),
      text: hex('#24362D'),
      soft: hex('#4D6258'),
      accent: hex('#3B8A93'),
      accentText: hex('#256A72'),
      accent2: hex('#E2BC80'),
      surface: rgba(255, 255, 250, 0.58),
      surfaceStrong: rgba(255, 255, 250, 0.88),
      line: rgba(36, 54, 45, 0.14),
      btnBg: hex('#24362D'),
      btnText: hex('#F7F9EF'),
      glowA: rgba(184, 222, 200, 0.5),
      glowB: rgba(255, 232, 180, 0.5),
      shadow: rgba(36, 54, 45, 0.2),
    },
    nums: { stars: 0, clouds: 1, sun: 0.9, dial: -12, clock: 870 },
  },
  golden: {
    colors: {
      bg: hex('#F8E4C8'),
      bgAlt: hex('#F4C797'),
      text: hex('#3F281D'),
      soft: hex('#6E4F3B'),
      accent: hex('#C86A3B'),
      accentText: hex('#9E4A25'),
      accent2: hex('#F0B25E'),
      surface: rgba(255, 247, 235, 0.56),
      surfaceStrong: rgba(255, 247, 235, 0.88),
      line: rgba(63, 40, 29, 0.15),
      btnBg: hex('#3F281D'),
      btnText: hex('#FFF6E8'),
      glowA: rgba(255, 176, 92, 0.6),
      glowB: rgba(255, 146, 108, 0.42),
      shadow: rgba(63, 40, 29, 0.24),
    },
    nums: { stars: 0, clouds: 0.6, sun: 1, dial: 12, clock: 1030 },
  },
  sunset: {
    colors: {
      bg: hex('#F1CEBE'),
      bgAlt: hex('#E2A793'),
      text: hex('#3C2430'),
      soft: hex('#6A4551'),
      accent: hex('#BE6046'),
      accentText: hex('#97432F'),
      accent2: hex('#ECB678'),
      surface: rgba(255, 243, 237, 0.52),
      surfaceStrong: rgba(255, 243, 237, 0.86),
      line: rgba(60, 36, 48, 0.16),
      btnBg: hex('#3C2430'),
      btnText: hex('#FFF3EA'),
      glowA: rgba(255, 148, 102, 0.55),
      glowB: rgba(178, 140, 190, 0.45),
      shadow: rgba(60, 36, 48, 0.26),
    },
    nums: { stars: 0.14, clouds: 0.32, sun: 0.95, dial: 45, clock: 1125 },
  },
  twilight: {
    colors: {
      bg: hex('#47416B'),
      bgAlt: hex('#6B4E73'),
      text: hex('#F6EEF5'),
      soft: hex('#CFC4E0'),
      accent: hex('#F0BE8E'),
      accentText: hex('#F2C797'),
      accent2: hex('#B9A8EA'),
      surface: rgba(255, 255, 255, 0.08),
      surfaceStrong: rgba(255, 255, 255, 0.13),
      line: rgba(255, 255, 255, 0.18),
      btnBg: hex('#F6EEF5'),
      btnText: hex('#2A2446'),
      glowA: rgba(208, 158, 255, 0.32),
      glowB: rgba(255, 165, 130, 0.3),
      shadow: rgba(0, 0, 0, 0.45),
    },
    nums: { stars: 0.55, clouds: 0.1, sun: 0.22, dial: 92, clock: 1180 },
  },
  evening: {
    colors: {
      bg: hex('#272A54'),
      bgAlt: hex('#3B3066'),
      text: hex('#F5EFE7'),
      soft: hex('#BBB6D6'),
      accent: hex('#E3BD84'),
      accentText: hex('#E8C794'),
      accent2: hex('#9C8CE0'),
      surface: rgba(255, 255, 255, 0.065),
      surfaceStrong: rgba(255, 255, 255, 0.11),
      line: rgba(255, 255, 255, 0.15),
      btnBg: hex('#F5EFE7'),
      btnText: hex('#1F2248'),
      glowA: rgba(148, 138, 255, 0.26),
      glowB: rgba(227, 189, 132, 0.22),
      shadow: rgba(0, 0, 0, 0.5),
    },
    nums: { stars: 0.85, clouds: 0, sun: 0, dial: 118, clock: 1265 },
  },
  night: {
    colors: {
      bg: hex('#10152F'),
      bgAlt: hex('#1D204C'),
      text: hex('#F5EFE3'),
      soft: hex('#ADACCB'),
      accent: hex('#E4C088'),
      accentText: hex('#E9C893'),
      accent2: hex('#807BDB'),
      surface: rgba(255, 255, 255, 0.05),
      surfaceStrong: rgba(255, 255, 255, 0.1),
      line: rgba(255, 255, 255, 0.14),
      btnBg: hex('#F5EFE3'),
      btnText: hex('#131834'),
      glowA: rgba(228, 192, 136, 0.22),
      glowB: rgba(110, 105, 220, 0.25),
      shadow: rgba(0, 0, 0, 0.55),
    },
    nums: { stars: 1, clouds: 0, sun: 0, dial: 135, clock: 1350 },
  },
}
