import { useEffect, useState } from 'react'
import { content } from '../content'
import { useDaySnapshot } from '../hooks/useDaySnapshot'
import { MOOD_META } from '../theme/moods'
import { Icon } from './Icons'

/** Ambient "virtual day clock" that follows the visitor through the page. */
export function DayClock() {
  const { mood, clock } = useDaySnapshot()
  const meta = MOOD_META[mood]
  const [hidden, setHidden] = useState(false)

  /* The chip is decorative; it steps aside once the footer enters so it never
     covers the copyright line. */
  useEffect(() => {
    const footer = document.querySelector('.site-footer')
    if (!footer || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: '0px 0px -24px 0px',
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="day-clock" aria-hidden="true" data-hidden={hidden ? 'true' : undefined}>
      <span className="day-clock__icon">
        <Icon name={meta.icon} />
      </span>
      <span className="day-clock__time">{clock}</span>
      <span className="day-clock__sep" />
      <span className="day-clock__label">{content.moods[mood]}</span>
    </div>
  )
}
