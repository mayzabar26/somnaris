import { useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { Approach } from './components/Approach'
import { ContactCta } from './components/ContactCta'
import { ContactDialog } from './components/ContactDialog'
import { DayClock } from './components/DayClock'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Journey } from './components/Journey'
import { LegalDialog, type LegalKind } from './components/LegalDialog'
import { SkyBackdrop } from './components/SkyBackdrop'
import { Testimonials } from './components/Testimonials'
import { Why } from './components/Why'
import { content } from './content'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { useDayCycleEngine } from './theme/dayCycle'

export default function App() {
  const reduced = usePrefersReducedMotion()
  useDayCycleEngine(reduced)

  const [contactOpen, setContactOpen] = useState(false)
  const [legalKind, setLegalKind] = useState<LegalKind | null>(null)

  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])
  const closeLegal = useCallback(() => setLegalKind(null), [])

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.setAttribute('data-visible', ''))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-visible', '')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.08 },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        {content.a11y.skipToContent}
      </a>
      <SkyBackdrop />
      <Header onOpenContact={openContact} />
      <main id="main" tabIndex={-1}>
        <Hero onOpenContact={openContact} />
        <About />
        <Approach />
        <Journey />
        <Why />
        <Testimonials />
        <ContactCta onOpenContact={openContact} />
      </main>
      <Footer onOpenLegal={setLegalKind} />
      <DayClock />
      <ContactDialog open={contactOpen} onClose={closeContact} />
      <LegalDialog kind={legalKind} onClose={closeLegal} />
    </>
  )
}
