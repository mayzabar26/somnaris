import { cssVars } from '../lib/math'
import { CloudShape } from './Icons'

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(20261228)
const STAR_COUNT = 78
const STARS = Array.from({ length: STAR_COUNT }, (_, index) => {
  const size = 1 + rand() * 2.1
  return {
    id: index,
    x: rand() * 100,
    y: rand() * 100,
    size,
    glow: size > 2.45,
    dur: 3.4 + rand() * 5.2,
    delay: rand() * 6,
    dim: 0.5 + rand() * 0.5,
  }
})

/** Fixed atmospheric layers that follow the active time-of-day theme. */
export function SkyBackdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__sky" />
      <div className="backdrop__sun" />
      <div className="backdrop__clouds">
        <CloudShape className="cloud cloud--1" />
        <CloudShape className="cloud cloud--2" />
        <CloudShape className="cloud cloud--3" />
        <CloudShape className="cloud cloud--4" />
      </div>
      <div className="backdrop__stars">
        {STARS.map((star) => (
          <span
            key={star.id}
            className={star.glow ? 'star star--glow' : 'star'}
            style={cssVars({
              '--x': `${star.x.toFixed(2)}%`,
              '--y': `${star.y.toFixed(2)}%`,
              '--s': `${star.size.toFixed(2)}px`,
              '--dur': `${star.dur.toFixed(2)}s`,
              '--delay': `${star.delay.toFixed(2)}s`,
              '--dim': star.dim.toFixed(2),
            })}
          />
        ))}
      </div>
      <div className="backdrop__grain" />
    </div>
  )
}
