import { content } from '../content'
import { cssVars } from '../lib/math'
import { Icon } from './Icons'
import { PhaseTag } from './PhaseTag'

export function About() {
  const about = content.about

  return (
    <section
      id="about"
      className="section section--about"
      data-day-section
      data-nav-section="about"
      aria-labelledby="about-title"
    >
      <div className="container about">
        <div className="about__media" data-reveal="right">
          <figure className="about__photo-main">
            <img
              src="/images/about-reading.webp"
              width={895}
              height={1120}
              alt={about.imageMainAlt}
              loading="lazy"
              decoding="async"
            />
          </figure>

          <figure className="about__photo-detail" data-reveal="up" style={cssVars({ '--reveal-delay': '180ms' })}>
            <img
              src="/images/about-nursery.webp"
              width={760}
              height={760}
              alt={about.imageDetailAlt}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{about.detailCaption}</figcaption>
          </figure>

          <div className="about__badge" aria-hidden="true">
            <svg className="about__badge-ring" viewBox="0 0 120 120">
              <defs>
                <path
                  id="aboutBadgePath"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text>
                <textPath href="#aboutBadgePath">{about.badgeText}</textPath>
              </text>
            </svg>
            <span className="about__badge-center">{about.badgeCenter}</span>
          </div>
        </div>

        <div className="about__content">
          <div data-reveal="up">
            <PhaseTag icon="sun" eyebrow={about.eyebrow} phase={about.phase} index={about.phaseIndex} />
          </div>

          <h2 id="about-title" className="section-title" data-reveal="up" style={cssVars({ '--reveal-delay': '70ms' })}>
            {about.titleLead}
            <em>{about.titleEm}</em>
          </h2>

          <div className="about__text" data-reveal="up" style={cssVars({ '--reveal-delay': '140ms' })}>
            {about.paragraphs.map((paragraph, index) => (
              <p key={paragraph.slice(0, 24)} className={index === 0 ? 'about__lead' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="about__values">
            {about.values.map((value, index) => (
              <li
                key={value.title}
                className="value-item"
                data-reveal="up"
                style={cssVars({ '--reveal-delay': `${index * 90}ms` })}
              >
                <span className="icon-tile" aria-hidden="true">
                  <Icon name={value.icon} />
                </span>
                <div className="value-item__body">
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
