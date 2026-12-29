import { useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { content } from '../content'
import { cssVars } from '../lib/math'
import { Icon } from './Icons'
import { PhaseTag } from './PhaseTag'

export function Testimonials() {
  const t = content.testimonials
  const total = t.slides.length
  const [index, setIndex] = useState(0)
  const pointerStart = useRef<{ x: number; y: number } | null>(null)

  const go = (direction: number) => setIndex((current) => (current + direction + total) % total)
  const goTo = (target: number) => setIndex(((target % total) + total) % total)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') {
      pointerStart.current = { x: event.clientX, y: event.clientY }
    }
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current
    pointerStart.current = null
    if (!start || event.pointerType !== 'touch') return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1)
    }
  }

  return (
    <section
      id="testimonials"
      className="section section--testimonials"
      data-day-section
      data-nav-section="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="container testimonials">
        <div className="testimonials__intro">
          <div data-reveal="up">
            <PhaseTag icon="moon" eyebrow={t.eyebrow} phase={t.phase} index={t.phaseIndex} />
          </div>
          <h2 id="testimonials-title" className="section-title" data-reveal="up" style={cssVars({ '--reveal-delay': '70ms' })}>
            {t.titleLead}
            <em>{t.titleEm}</em>
          </h2>
          <p className="section-lede" data-reveal="up" style={cssVars({ '--reveal-delay': '140ms' })}>
            {t.intro}
          </p>
          <p className="testimonials__disclosure" data-reveal="up" style={cssVars({ '--reveal-delay': '200ms' })}>
            <Icon name="shield" className="testimonials__disclosure-icon" />
            <span>{t.disclosure}</span>
          </p>
        </div>

        <div
          className="testimonial-card"
          role="region"
          aria-roledescription="carousel"
          aria-label={t.carouselLabel}
          data-reveal="up"
          style={cssVars({ '--reveal-delay': '120ms' })}
          onKeyDown={handleKeyDown}
        >
          <div className="testimonial-card__top">
            <span className="placeholder-badge">
              <Icon name="info" />
              {t.badge}
            </span>
            <span className="testimonial-card__count" aria-live="polite">
              {t.slideLabel(index + 1, total)}
            </span>
          </div>

          <div
            className="testimonial-card__stage"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              pointerStart.current = null
            }}
          >
            {t.slides.map((slide, slideIndex) => (
              <figure
                key={slide.id}
                className="testimonial-slide"
                hidden={slideIndex !== index}
                role="group"
                aria-roledescription="slide"
                aria-label={t.slideLabel(slideIndex + 1, total)}
              >
                <span className="testimonial-slide__mark" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="testimonial-slide__quote">
                  <p>{slide.quote}</p>
                </blockquote>
                <figcaption className="testimonial-slide__caption">
                  <span className="testimonial-slide__avatar" aria-hidden="true">
                    {slide.index}
                  </span>
                  <span className="testimonial-slide__meta">
                    <strong>{t.placeholderNote}</strong>
                    <span>{slide.attribution}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="testimonial-card__controls">
            <div className="testimonial-dots">
              {t.slides.map((slide, slideIndex) => (
                <button
                  key={slide.id}
                  type="button"
                  className="testimonial-dot"
                  aria-label={t.goTo(slide.index)}
                  aria-current={slideIndex === index ? 'true' : undefined}
                  onClick={() => goTo(slideIndex)}
                />
              ))}
            </div>
            <div className="testimonial-arrows">
              <button type="button" className="round-btn" aria-label={t.prev} onClick={() => go(-1)}>
                <Icon name="arrowLeft" />
              </button>
              <button type="button" className="round-btn" aria-label={t.next} onClick={() => go(1)}>
                <Icon name="arrowRight" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
