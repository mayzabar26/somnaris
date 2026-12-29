import type { MouseEvent as ReactMouseEvent } from 'react'
import { content } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { scrollToSection } from '../lib/scroll'
import { BrandMark, Icon } from './Icons'
import type { LegalKind } from './LegalDialog'

interface FooterProps {
  onOpenLegal: (kind: LegalKind) => void
}

export function Footer({ onOpenLegal }: FooterProps) {
  const reduced = usePrefersReducedMotion()
  const { footer, brand, nav, a11y } = content

  const handleNavClick = (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    scrollToSection(id, reduced)
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="brand brand--footer" href="#home" aria-label={a11y.backToTop} onClick={(event) => handleNavClick(event, 'home')}>
              <span className="brand__mark" aria-hidden="true">
                <BrandMark />
              </span>
              <span className="brand__name">{brand.name}</span>
            </a>
            <p className="site-footer__desc">{footer.description}</p>

            <div className="site-footer__social">
              <p className="site-footer__heading">{footer.socialTitle}</p>
              <ul className="social-list">
                {footer.socials.map((social) => (
                  <li key={social.label}>
                    <span className="social-chip" title={footer.socialAria(social.label)}>
                      <span>{social.label}</span>
                      <span className="social-chip__tag">{social.tag}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav className="site-footer__col" aria-label={footer.exploreTitle}>
            <p className="site-footer__heading">{footer.exploreTitle}</p>
            <ul className="footer-links">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={(event) => handleNavClick(event, item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <p className="site-footer__heading">{footer.contactTitle}</p>
            <dl className="footer-contact">
              {footer.contact.map((row) => (
                <div key={row.label} className="footer-contact__row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="footer-note">
              <Icon name="info" />
              <span>{footer.contactNote}</span>
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>{footer.copyright(new Date().getFullYear())}</p>
          <p className="site-footer__made">{footer.madeWith}</p>
          <div className="site-footer__legal">
            <button type="button" className="link-btn" onClick={() => onOpenLegal('privacy')}>
              {footer.privacy}
            </button>
            <span className="site-footer__dot" aria-hidden="true">
              ·
            </span>
            <button type="button" className="link-btn" onClick={() => onOpenLegal('terms')}>
              {footer.terms}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
