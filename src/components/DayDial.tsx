import { content } from '../content'
import { useDaySnapshot } from '../hooks/useDaySnapshot'
import { cssVars } from '../lib/math'
import { MOOD_DIAL_ANGLE, type MoodId } from '../theme/moods'
import { Icon } from './Icons'

const STATION_ACTIVE: Record<string, MoodId[]> = {
  morning: ['morning'],
  daylight: ['daylight', 'afternoon'],
  sunset: ['golden', 'sunset'],
  night: ['twilight', 'evening', 'night'],
}

interface DayDialProps {
  onNavigate: (sectionId: string) => void
}

/**
 * Signature hero visual: a dial of the day that echoes the journey arc.
 * The orb follows the visitor through the page via `--dial-angle`.
 */
export function DayDial({ onNavigate }: DayDialProps) {
  const { mood } = useDaySnapshot()
  const { dial } = content

  return (
    <div className="dial" role="group" aria-label={dial.ariaLabel}>
      <svg className="dial__rings" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dialDayArc" x1="64" y1="336" x2="336" y2="336" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--accent-2)" />
            <stop offset="0.5" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>
        <circle className="dial__ring dial__ring--outer" cx="200" cy="200" r="198" />
        <circle className="dial__ring dial__ring--ticks" cx="200" cy="200" r="190" pathLength={100} />
        <path className="dial__arc" d="M 64.2 335.8 A 186 186 0 1 1 335.8 335.8" stroke="url(#dialDayArc)" />
        <circle className="dial__ring dial__ring--inner" cx="200" cy="200" r="176" />
      </svg>

      <div className="dial__orb" aria-hidden="true">
        <span className="dial__orb-dot" />
      </div>

      <div className="dial__photo">
        <img
          src="/images/hero-morning.webp"
          width={900}
          height={900}
          alt={dial.photoAlt}
          fetchPriority="high"
          decoding="async"
        />
        <span className="dial__photo-tint" aria-hidden="true" />
        <span className="dial__photo-sheen" aria-hidden="true" />
      </div>

      {dial.stations.map((station) => {
        const angle = MOOD_DIAL_ANGLE[station.mood] ?? 0
        const active = STATION_ACTIVE[station.mood]?.includes(mood) ?? false
        return (
          <div className="dial__slot" key={station.mood} style={cssVars({ '--a': `${angle}deg` })}>
            <button
              type="button"
              className="dial__station"
              data-active={active ? 'true' : undefined}
              aria-label={dial.stationAria(station.label, station.hint)}
              onClick={() => onNavigate(station.target)}
            >
              <Icon name={station.icon} className="dial__station-icon" />
              <span>{station.label}</span>
            </button>
          </div>
        )
      })}

      <p className="dial__caption" aria-hidden="true">
        <span className="dial__caption-dot" />
        {dial.caption}
      </p>
    </div>
  )
}
