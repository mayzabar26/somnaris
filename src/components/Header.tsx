import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { content } from '../content'
import { useDaySnapshot } from '../hooks/useDaySnapshot'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { cssVars } from '../lib/math'
import { scrollToSection } from '../lib/scroll'
import { MOOD_DOT, MOOD_META } from '../theme/moods'
import { BrandMark, Icon } from './Icons'

interface HeaderProps {
  onOpenContact: () => void
}

function isPlainLeftClick(event: ReactMouseEvent<HTMLAnchorElement>): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function Header({ onOpenContact }: HeaderProps) {
  const reduced = usePrefersReducedMotion()
  const { nav: activeNav } = useDaySnapshot()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const barRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const measureIndicator = useCallback(() => {
    const link = linkRefs.current[activeNav]
    if (!link || link.offsetWidth === 0) return
    setIndicator({ left: link.offsetLeft, width: link.offsetWidth, ready: true })
  }, [activeNav])

  useLayoutEffect(() => {
    measureIndicator()
  }, [measureIndicator])

  useEffect(() => {
    window.addEventListener('resize', measureIndicator)
    const raf = requestAnimationFrame(measureIndicator)
    let cancelled = false
    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureIndicator()
      })
    }
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measureIndicator)
    }
  }, [measureIndicator])

  const handleNavClick = (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isPlainLeftClick(event)) return
    event.preventDefault()
    scrollToSection(id, reduced)
  }

  const handleMobileNavigate = (id: string) => {
    setMenuOpen(false)
    scrollToSection(id, reduced)
  }

  const handleMobileContact = () => {
    setMenuOpen(false)
    onOpenContact()
  }

  return (
    <>
      <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
        <div className="site-header__bar" ref={barRef}>
          <a
            className="brand"
            href="#home"
            aria-label={content.a11y.backToTop}
            onClick={(event) => handleNavClick(event, 'home')}
          >
            <span className="brand__mark" aria-hidden="true">
              <BrandMark />
            </span>
            <span className="brand__name">{content.brand.name}</span>
          </a>

          <nav className="site-nav" aria-label={content.a11y.primaryNav}>
            <div className="site-nav__list">
              <span
                className="site-nav__indicator"
                aria-hidden="true"
                data-ready={indicator.ready ? 'true' : undefined}
                style={cssVars({ '--left': `${indicator.left}px`, '--width': `${indicator.width}px` })}
              />
              {content.nav.map((item) => {
                const active = activeNav === item.id
                return (
                  <a
                    key={item.id}
                    ref={(node) => {
                      linkRefs.current[item.id] = node
                    }}
                    className="site-nav__link"
                    href={`#${item.id}`}
                    aria-current={active ? 'location' : undefined}
                    data-active={active ? 'true' : undefined}
                    style={cssVars({ '--dot': MOOD_DOT[item.mood] })}
                    onClick={(event) => handleNavClick(event, item.id)}
                  >
                    <span className="site-nav__dot" aria-hidden="true" />
                    {item.label}
                  </a>
                )
              })}
            </div>
          </nav>

          <div className="site-header__actions">
            <button type="button" className="btn btn--primary btn--sm site-header__cta" onClick={onOpenContact}>
              <span className="site-header__cta-full">{content.header.cta}</span>
              <span className="site-header__cta-short">{content.header.ctaShort}</span>
              <Icon name="arrowRight" className="btn__icon" />
            </button>
            <button
              type="button"
              className="menu-btn"
              aria-label={content.a11y.openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <MobileMenu onClose={() => setMenuOpen(false)} onNavigate={handleMobileNavigate} onContact={handleMobileContact} />
      )}
    </>
  )
}

interface MobileMenuProps {
  onClose: () => void
  onNavigate: (id: string) => void
  onContact: () => void
}

function MobileMenu({ onClose, onNavigate, onContact }: MobileMenuProps) {
  const { nav: activeNav } = useDaySnapshot()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null)
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [onClose])

  return (
    <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label={content.a11y.mobileMenu}>
      <button
        type="button"
        className="mobile-menu__scrim"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
      />
      <div className="mobile-menu__panel" ref={panelRef}>
        <div className="mobile-menu__top">
          <span className="brand brand--static" aria-hidden="true">
            <span className="brand__mark">
              <BrandMark />
            </span>
            <span className="brand__name">{content.brand.name}</span>
          </span>
          <button
            type="button"
            ref={closeRef}
            className="mobile-menu__close"
            aria-label={content.a11y.closeMenu}
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>

        <nav aria-label={content.a11y.mobileMenu}>
          <ul className="mobile-menu__list">
            {content.nav.map((item, index) => {
              const meta = MOOD_META[item.mood]
              const active = activeNav === item.id
              return (
                <li key={item.id}>
                  <a
                    className="mobile-menu__link"
                    href={`#${item.id}`}
                    aria-current={active ? 'location' : undefined}
                    data-active={active ? 'true' : undefined}
                    style={cssVars({
                      '--dot': MOOD_DOT[item.mood],
                      '--i': index,
                    })}
                    onClick={(event) => {
                      if (!isPlainLeftClick(event)) return
                      event.preventDefault()
                      onNavigate(item.id)
                    }}
                  >
                    <span className="mobile-menu__index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="mobile-menu__label">{item.label}</span>
                    <span className="mobile-menu__mood">
                      <Icon name={meta.icon} />
                      {content.moods[item.mood]}
                    </span>
                    <Icon name="arrowUpRight" className="mobile-menu__arrow" />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mobile-menu__foot">
          <button type="button" className="btn btn--primary btn--lg mobile-menu__cta" onClick={onContact}>
            <span>{content.hero.primaryCta}</span>
            <Icon name="arrowRight" className="btn__icon" />
          </button>
          <p className="mobile-menu__tagline">{content.brand.tagline}</p>
        </div>
      </div>
    </div>
  )
}
