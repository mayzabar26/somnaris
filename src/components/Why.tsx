import { content } from '../content'
import { cssVars } from '../lib/math'
import { CrescentShape, Icon } from './Icons'
import { PhaseTag } from './PhaseTag'

export function Why() {
  const why = content.why

  return (
    <section
      id="why"
      className="section section--why"
      data-day-section
      data-nav-section="journey"
      aria-labelledby="why-title"
    >
      <div className="container why">
        <div className="why__intro">
          <div data-reveal="up">
            <PhaseTag icon="moon" eyebrow={why.eyebrow} phase={why.phase} index={why.phaseIndex} />
          </div>
          <h2 id="why-title" className="section-title" data-reveal="up" style={cssVars({ '--reveal-delay': '70ms' })}>
            {why.titleLead}
            <em>{why.titleEm}</em>
          </h2>
          <p className="section-lede" data-reveal="up" style={cssVars({ '--reveal-delay': '140ms' })}>
            {why.intro}
          </p>

          <div className="why__motif" aria-hidden="true">
            <span className="why__ring why__ring--1" />
            <span className="why__ring why__ring--2" />
            <span className="why__ring why__ring--3" />
            <span className="why__moon">
              <CrescentShape />
            </span>
            <span className="why__spark why__spark--1">
              <Icon name="star" />
            </span>
            <span className="why__spark why__spark--2">
              <Icon name="star" />
            </span>
            <span className="why__spark why__spark--3">
              <Icon name="star" />
            </span>
          </div>
        </div>

        <ul className="why__list">
          {why.items.map((item, index) => (
            <li
              key={item.title}
              className="why-item"
              data-reveal="up"
              style={cssVars({ '--reveal-delay': `${index * 70}ms` })}
            >
              <span className="why-item__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="icon-tile why-item__icon" aria-hidden="true">
                <Icon name={item.icon} />
              </span>
              <div className="why-item__body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
