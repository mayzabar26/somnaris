import { content } from '../content'
import { cssVars } from '../lib/math'
import { Icon } from './Icons'
import { PhaseTag } from './PhaseTag'

const FIREFLIES = [
  { left: 12, top: 34, size: 5, dur: 9, delay: 0, drift: 26 },
  { left: 24, top: 62, size: 3, dur: 11, delay: -3, drift: -18 },
  { left: 38, top: 22, size: 4, dur: 8, delay: -5, drift: 20 },
  { left: 58, top: 16, size: 3, dur: 12, delay: -1.5, drift: -24 },
  { left: 72, top: 42, size: 5, dur: 10, delay: -6, drift: 16 },
  { left: 84, top: 26, size: 3, dur: 9.5, delay: -2, drift: -14 },
  { left: 90, top: 58, size: 4, dur: 12.5, delay: -7, drift: 22 },
  { left: 8, top: 70, size: 3, dur: 10.5, delay: -4, drift: 16 },
  { left: 46, top: 56, size: 3, dur: 13, delay: -8, drift: -20 },
  { left: 66, top: 70, size: 4, dur: 9, delay: -2.5, drift: 18 },
]

interface ContactCtaProps {
  onOpenContact: () => void
}

export function ContactCta({ onOpenContact }: ContactCtaProps) {
  const contact = content.contact

  return (
    <section
      id="contact"
      className="contact"
      data-day-section
      data-nav-section="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact__scene" aria-hidden="true">
        <span className="contact__moon">
          <span className="contact__moon-core" />
        </span>
        <div className="contact__fireflies">
          {FIREFLIES.map((fly, index) => (
            <span
              key={index}
              className="firefly"
              style={cssVars({
                '--x': `${fly.left}%`,
                '--y': `${fly.top}%`,
                '--s': `${fly.size}px`,
                '--dur': `${fly.dur}s`,
                '--delay': `${fly.delay}s`,
                '--drift': `${fly.drift}px`,
              })}
            />
          ))}
        </div>
        <svg className="contact__hills" viewBox="0 0 1440 240" preserveAspectRatio="none">
          <path
            className="contact__hill contact__hill--back"
            d="M0 150 C 240 70 420 110 720 150 C 980 185 1200 120 1440 90 L1440 240 L0 240 Z"
          />
          <path
            className="contact__hill contact__hill--front"
            d="M0 190 C 280 120 520 170 760 190 C 1040 213 1240 160 1440 150 L1440 240 L0 240 Z"
          />
        </svg>
      </div>

      <div className="container contact__inner">
        <div data-reveal="up">
          <PhaseTag icon="moon" eyebrow={contact.eyebrow} phase={contact.phase} index={contact.phaseIndex} />
        </div>
        <h2 id="contact-title" className="contact__title" data-reveal="up" style={cssVars({ '--reveal-delay': '80ms' })}>
          {contact.titleLead}
          <em>{contact.titleEm}</em>
        </h2>
        <p className="contact__supporting" data-reveal="up" style={cssVars({ '--reveal-delay': '160ms' })}>
          {contact.supporting}
        </p>
        <div className="contact__actions" data-reveal="up" style={cssVars({ '--reveal-delay': '240ms' })}>
          <button type="button" className="btn btn--primary btn--lg contact__cta" onClick={onOpenContact}>
            <span>{contact.cta}</span>
            <Icon name="arrowRight" className="btn__icon" />
          </button>
          <p className="contact__hint">
            <Icon name="info" />
            <span>{contact.hint}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
