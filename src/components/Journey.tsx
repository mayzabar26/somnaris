import { useEffect, useRef, useState } from 'react'
import { content } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { clamp, cssVars } from '../lib/math'
import { CrescentShape, Icon } from './Icons'
import { PhaseTag } from './PhaseTag'

/* Quadratic arc shared by the SVG path and the positioned markers. */
const ARC = { y0: 62, cy: -58, y1: 118, height: 140 }
const ARC_PATH = 'M 0 62 Q 500 -58 1000 118'
const STATIONS = [0.125, 0.375, 0.625, 0.875]
const SUN_FIRST = STATIONS[0]
const SUN_LAST = STATIONS[STATIONS.length - 1]

function arcY(t: number): number {
  const u = 1 - t
  return u * u * ARC.y0 + 2 * u * t * ARC.cy + t * t * ARC.y1
}

function arcTop(t: number): string {
  return `${((arcY(t) / ARC.height) * 100).toFixed(3)}%`
}

export function Journey() {
  const reduced = usePrefersReducedMotion()
  const journey = content.journey
  const total = String(journey.steps.length).padStart(2, '0')

  const arcRef = useRef<HTMLDivElement>(null)
  const miniRef = useRef<HTMLDivElement>(null)
  const sunRef = useRef<HTMLSpanElement>(null)
  const miniSunRef = useRef<HTMLSpanElement>(null)
  const stepRefs = useRef<Array<HTMLLIElement | null>>([])
  const [activeStep, setActiveStep] = useState(0)
  const activeRef = useRef(0)

  useEffect(() => {
    let raf = 0

    const placeSun = (el: HTMLSpanElement | null, t: number) => {
      if (!el) return
      el.style.left = `${(t * 100).toFixed(3)}%`
      el.style.top = arcTop(t)
    }

    const update = () => {
      raf = 0
      const steps = stepRefs.current.filter((el): el is HTMLLIElement => el !== null)
      if (steps.length < 2) return
      const focus = window.innerHeight * 0.56
      const centers = steps.map((el) => {
        const rect = el.getBoundingClientRect()
        return rect.top + rect.height / 2
      })
      const span = Math.max(1, centers[centers.length - 1] - centers[0])
      const q = clamp(((focus - centers[0]) / span) * (steps.length - 1), 0, steps.length - 1)
      const t = SUN_FIRST + (q / (steps.length - 1)) * (SUN_LAST - SUN_FIRST)
      const tValue = t.toFixed(4)

      arcRef.current?.style.setProperty('--journey', tValue)
      miniRef.current?.style.setProperty('--journey', tValue)
      placeSun(sunRef.current, t)
      placeSun(miniSunRef.current, t)

      const next = clamp(Math.round(q), 0, steps.length - 1)
      if (next !== activeRef.current) {
        activeRef.current = next
        setActiveStep(next)
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const goToStep = (index: number) => {
    stepRefs.current[index]?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'center',
    })
  }

  const sunStyle = { left: `${SUN_FIRST * 100}%`, top: arcTop(SUN_FIRST) }

  return (
    <section
      id="journey"
      className="section section--journey"
      data-day-section
      data-nav-section="journey"
      aria-labelledby="journey-title"
    >
      <div className="container">
        <header className="journey__header">
          <div data-reveal="up">
            <PhaseTag icon="sunset" eyebrow={journey.eyebrow} phase={journey.phase} index={journey.phaseIndex} />
          </div>
          <h2 id="journey-title" className="section-title" data-reveal="up" style={cssVars({ '--reveal-delay': '70ms' })}>
            {journey.titleLead}
            <em>{journey.titleEm}</em>
          </h2>
          <p className="section-lede" data-reveal="up" style={cssVars({ '--reveal-delay': '140ms' })}>
            {journey.intro}
          </p>
        </header>

        <div className="journey__layout">
          <div className="journey__visual">
            <div className="journey__arc-card" ref={arcRef} data-reveal="up">
              <div className="journey__arc" role="group" aria-label={journey.arcAriaLabel}>
                <svg
                  className="journey__arc-svg"
                  viewBox={`0 0 1000 ${ARC.height}`}
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="journeyArcFill" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="var(--accent-2)" />
                      <stop offset="1" stopColor="var(--accent)" />
                    </linearGradient>
                  </defs>
                  <path className="journey__arc-base" d={ARC_PATH} pathLength={1} />
                  <path className="journey__arc-fill" d={ARC_PATH} pathLength={1} stroke="url(#journeyArcFill)" />
                </svg>

                <span className="journey__cap journey__cap--start" aria-hidden="true" />
                <span className="journey__cap journey__cap--end" aria-hidden="true">
                  <CrescentShape />
                </span>

                <span className="journey__sun" ref={sunRef} aria-hidden="true" style={sunStyle} />

                {STATIONS.map((t, index) => {
                  const active = activeStep === index
                  const step = journey.steps[index]
                  return (
                    <button
                      key={t}
                      type="button"
                      className="journey__station"
                      data-active={active ? 'true' : undefined}
                      style={{ left: `${t * 100}%`, top: arcTop(t) }}
                      aria-label={`${journey.stepWord} ${index + 1}: ${step.title}`}
                      aria-current={active ? 'step' : undefined}
                      onClick={() => goToStep(index)}
                    >
                      <span className="journey__station-dot" aria-hidden="true" />
                      <span className="journey__station-label" aria-hidden="true">
                        {journey.stepWord} {index + 1}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <figure className="journey__photo" data-reveal="up" style={cssVars({ '--reveal-delay': '120ms' })}>
              <img
                src="/images/journey-sunset.webp"
                width={1264}
                height={848}
                alt={journey.photoAlt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{journey.photoCaption}</figcaption>
            </figure>
          </div>

          <div className="journey__flow">
            <div className="journey__mini" ref={miniRef} aria-hidden="true">
              <div className="journey__mini-arc">
                <svg viewBox={`0 0 1000 ${ARC.height}`} preserveAspectRatio="none" fill="none">
                  <path className="journey__arc-base" d={ARC_PATH} pathLength={1} />
                  <path className="journey__arc-fill" d={ARC_PATH} pathLength={1} stroke="url(#journeyArcFill)" />
                </svg>
                <span className="journey__sun journey__sun--mini" ref={miniSunRef} style={sunStyle} />
              </div>
              <span className="journey__mini-label">
                {journey.stepWord} {String(activeStep + 1).padStart(2, '0')} / {total}
              </span>
            </div>

            <ol className="journey__steps">
              {journey.steps.map((step, index) => (
                <li
                  key={step.title}
                  ref={(node) => {
                    stepRefs.current[index] = node
                  }}
                  className="journey__step"
                  data-active={activeStep === index ? 'true' : undefined}
                >
                  <span className="journey__step-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="journey__step-body">
                    <p className="journey__step-word">
                      {journey.stepWord} {index + 1}
                    </p>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="journey__note" data-reveal="up">
          <Icon name="sparkles" className="journey__note-icon" />
          <span>{journey.note}</span>
        </p>
      </div>
    </section>
  )
}
