import { useState } from 'react'
import { content } from '../content'
import { cssVars } from '../lib/math'
import { Icon } from './Icons'
import { PhaseTag } from './PhaseTag'

const SPAN_PATTERN = ['wide', 'wide', 'third', 'third', 'third', 'wide', 'wide'] as const

export function Approach() {
  const approach = content.approach
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section
      id="approach"
      className="section section--approach"
      data-day-section
      data-nav-section="approach"
      aria-labelledby="approach-title"
    >
      <div className="container">
        <header className="approach__header">
          <div className="approach__header-main">
            <div data-reveal="up">
              <PhaseTag icon="sun" eyebrow={approach.eyebrow} phase={approach.phase} index={approach.phaseIndex} />
            </div>
            <h2 id="approach-title" className="section-title" data-reveal="up" style={cssVars({ '--reveal-delay': '70ms' })}>
              {approach.titleLead}
              <em>{approach.titleEm}</em>
            </h2>
          </div>
          <p className="section-lede approach__lede" data-reveal="up" style={cssVars({ '--reveal-delay': '140ms' })}>
            {approach.intro}
          </p>
        </header>

        <div className="services">
          {approach.services.map((service, index) => {
            const open = openId === service.id
            const detailsId = `service-${service.id}-details`
            return (
              <article
                key={service.id}
                className="service-card"
                data-span={SPAN_PATTERN[index] ?? 'third'}
                data-open={open ? 'true' : undefined}
                data-reveal="up"
                style={cssVars({ '--reveal-delay': `${(index % 3) * 80}ms` })}
              >
                <span className="service-card__glow" aria-hidden="true" />
                <div className="service-card__top">
                  <span className="icon-tile service-card__icon" aria-hidden="true">
                    <Icon name={service.icon} />
                  </span>
                  <span className="service-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__summary">{service.summary}</p>

                <button
                  type="button"
                  className="service-card__toggle"
                  aria-expanded={open}
                  aria-controls={detailsId}
                  onClick={() => setOpenId(open ? null : service.id)}
                >
                  <span>{open ? approach.hide : approach.explore}</span>
                  <span className="service-card__toggle-icon" aria-hidden="true">
                    <Icon name="plus" />
                  </span>
                </button>

                <div
                  id={detailsId}
                  className="service-card__details"
                  data-open={open ? 'true' : undefined}
                  aria-hidden={!open}
                  inert={!open}
                >
                  <div className="service-card__details-clip">
                    <div className="service-card__details-inner">
                      <p className="service-card__includes-title">{service.includesTitle}</p>
                      <ul className="service-card__includes">
                        {service.includes.map((item) => (
                          <li key={item}>
                            <span className="service-card__check" aria-hidden="true">
                              <Icon name="check" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <p className="approach__note" data-reveal="up">
          <Icon name="info" className="approach__note-icon" />
          <span>{approach.note}</span>
        </p>
      </div>
    </section>
  )
}
