export type MoodId =
  | 'morning'
  | 'daylight'
  | 'afternoon'
  | 'golden'
  | 'sunset'
  | 'twilight'
  | 'evening'
  | 'night'

export type MoodIcon = 'sunrise' | 'sun' | 'sunset' | 'moon'

export interface MoodMeta {
  /** Short human label shown in the ambient day clock. */
  label: string
  icon: MoodIcon
}

export const MOODS: MoodId[] = [
  'morning',
  'daylight',
  'afternoon',
  'golden',
  'sunset',
  'twilight',
  'evening',
  'night',
]

export const MOOD_META: Record<MoodId, MoodMeta> = {
  morning: { label: 'Morning', icon: 'sunrise' },
  daylight: { label: 'Daylight', icon: 'sun' },
  afternoon: { label: 'Afternoon', icon: 'sun' },
  golden: { label: 'Golden Hour', icon: 'sunset' },
  sunset: { label: 'Sunset', icon: 'sunset' },
  twilight: { label: 'Twilight', icon: 'moon' },
  evening: { label: 'Early Night', icon: 'moon' },
  night: { label: 'Night', icon: 'moon' },
}

/** Accent swatch for each mood, used for nav hover/active dots and dial stations. */
export const MOOD_DOT: Record<MoodId, string> = {
  morning: '#B062A0',
  daylight: '#7A5AC8',
  afternoon: '#9A6BD0',
  golden: '#D07FA8',
  sunset: '#C06AA8',
  twilight: '#F79BB0',
  evening: '#B9A2F2',
  night: '#F598AE',
}

/** Dial station angle (deg, clockwise from upright) for each mood. */
export const MOOD_DIAL_ANGLE: Partial<Record<MoodId, number>> = {
  morning: -135,
  daylight: -45,
  sunset: 45,
  night: 135,
}
