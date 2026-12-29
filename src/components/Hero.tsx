import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { content } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { cssVars } from '../lib/math'
import { scrollToSection } from '../lib/scroll'
import { DayDial } from './DayDial'
import { CloudShape, CrescentShape, Icon } from './Icons'

interface HeroProps {
  onOpenContact: () => void
}

export function Hero({ onOpenContact }: HeroProps) {
  const reduced = usePrefersReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef(0)
  const hero = content.hero

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch') return
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', x.toFixed(3))
      el.style.setProperty('--my', y.toFixed(3))
    })
  }

  const handlePointerLeave = () => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--mx', '0')
    el.style.setProperty('--my', '0')
  }

  return (
    <section
      id="home"
      className="hero"
      data-day-section
      data-nav-section="home"
      aria-labelledby="hero-title"
    >
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="phase-tag hero__eyebrow hero-intro" style={cssVars({ '--i': 0 })}>
            <span className="phase-tag__icon">
              <Icon name="sunrise" />
            </span>
            <span>{hero.eyebrow}</span>
            <span className="phase-tag__sep" aria-hidden="true" />
            <span className="phase-tag__time">{hero.phase}</span>
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span className="hero__line-inner" style={cssVars({ '--i': 1 })}>
                {hero.titleLine1[0]}
                <em>{hero.titleLine1[1]}</em>
              </span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner" style={cssVars({ '--i': 2 })}>
                {hero.titleLine2[0]}
                <em>{hero.titleLine2[1]}</em>
              </span>
            </span>
          </h1>

          <p className="hero__lede hero-intro" style={cssVars({ '--i': 3 })}>
            {hero.supporting}
          </p>

          <div className="hero__actions hero-intro" style={cssVars({ '--i': 4 })}>
            <button type="button" className="btn btn--primary btn--lg" onClick={onOpenContact}>
              <span>{hero.primaryCta}</span>
              <Icon name="arrowRight" className="btn__icon" />
            </button>
            <a
              className="link-cta"
              href="#approach"
              onClick={(event) => {
                event.preventDefault()
                scrollToSection('approach', reduced)
              }}
            >
              <span className="link-cta__icon" aria-hidden="true">
                <Icon name="arrowDown" />
              </span>
              <span>{hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        <div
          className="hero__stage"
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="hero__watermark" aria-hidden="true">
            {hero.watermark}
          </div>

          <div className="floats" aria-hidden="true">
            <span className="float float--cloud1" style={cssVars({ '--depth': 14, '--dur': '9s', '--delay': '-2s' })}>
              <span className="float__inner">
                <CloudShape />
              </span>
            </span>
            <span className="float float--sphere" style={cssVars({ '--depth': 22, '--dur': '7.5s', '--delay': '-1s' })}>
              <span className="float__inner" />
            </span>
            <span className="float float--crescent" style={cssVars({ '--depth': 18, '--dur': '8.5s', '--delay': '-3.5s' })}>
              <span className="float__inner">
                <CrescentShape />
              </span>
            </span>
            <span className="float float--star" style={cssVars({ '--depth': 26, '--dur': '6.5s', '--delay': '-0.5s' })}>
              <span className="float__inner">
                <Icon name="star" />
              </span>
            </span>
            <span className="float float--donut" style={cssVars({ '--depth': 16, '--dur': '10s', '--delay': '-4s' })}>
              <span className="float__inner" />
            </span>
            <span className="float float--cloud2" style={cssVars({ '--depth': 10, '--dur': '11s', '--delay': '-5s' })}>
              <span className="float__inner">
                <CloudShape />
              </span>
            </span>
          </div>

          <DayDial onNavigate={(id) => scrollToSection(id, reduced)} />
        </div>
      </div>

      <a
        className="hero__scroll"
        href="#about"
        onClick={(event) => {
          event.preventDefault()
          scrollToSection('about', reduced)
        }}
      >
        <span className="hero__scroll-line" aria-hidden="true" />
        <span>{hero.scrollHint}</span>
      </a>
    </section>
  )
}
