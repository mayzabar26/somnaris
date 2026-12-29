import type { UiIconName } from './Icons'
import { Icon } from './Icons'

interface PhaseTagProps {
  icon: UiIconName
  eyebrow: string
  phase: string
  index: string
}

/** Small chapter marker that ties each section to a moment of the day. */
export function PhaseTag({ icon, eyebrow, phase, index }: PhaseTagProps) {
  return (
    <p className="phase-tag">
      <span className="phase-tag__icon">
        <Icon name={icon} />
      </span>
      <span>{eyebrow}</span>
      <span className="phase-tag__sep" aria-hidden="true" />
      <span className="phase-tag__time">
        {phase} · {index}
      </span>
    </p>
  )
}
