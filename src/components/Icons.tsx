import type { ReactNode } from 'react'

export type IconName =
  | 'sunrise'
  | 'sun'
  | 'sunset'
  | 'moon'
  | 'chat'
  | 'sparkles'
  | 'family'
  | 'chart'
  | 'compass'
  | 'feather'
  | 'sliders'
  | 'sprout'
  | 'calendar'
  | 'wallet'

export type UiIconName =
  | IconName
  | 'arrowRight'
  | 'arrowDown'
  | 'arrowUpRight'
  | 'arrowLeft'
  | 'plus'
  | 'check'
  | 'close'
  | 'info'
  | 'shield'
  | 'star'

const ICONS: Record<UiIconName, ReactNode> = {
  sunrise: (
    <>
      <path d="M12 3.8v2.4" />
      <path d="M5.4 7.2l1.7 1.7" />
      <path d="M18.6 7.2l-1.7 1.7" />
      <path d="M2.8 13.6h1.8" />
      <path d="M19.4 13.6h1.8" />
      <path d="M3 17.2h18" />
      <path d="M7.2 17.2a4.8 4.8 0 0 1 9.6 0" />
      <path d="M8.6 20.8h6.8" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.9v2.2" />
      <path d="M12 18.9v2.2" />
      <path d="M2.9 12H5.1" />
      <path d="M18.9 12h2.2" />
      <path d="M5.6 5.6l1.6 1.6" />
      <path d="M16.8 16.8l1.6 1.6" />
      <path d="M18.4 5.6l-1.6 1.6" />
      <path d="M7.2 16.8l-1.6 1.6" />
    </>
  ),
  sunset: (
    <>
      <path d="M3 17.2h18" />
      <path d="M7.5 17.2a4.5 4.5 0 1 1 9 0" />
      <path d="M12 3.4v2.2" />
      <path d="M5.6 6.2l1.5 1.5" />
      <path d="M18.4 6.2l-1.5 1.5" />
      <path d="M8.6 20.8h6.8" />
    </>
  ),
  moon: <path d="M20.2 14.4A8.6 8.6 0 1 1 9.5 3.8a6.9 6.9 0 0 0 10.7 10.6Z" />,
  chat: (
    <>
      <path d="M4 6.6A2.6 2.6 0 0 1 6.6 4h10.8A2.6 2.6 0 0 1 20 6.6v6.8a2.6 2.6 0 0 1-2.6 2.6h-5.2L8 20v-4H6.6A2.6 2.6 0 0 1 4 13.4Z" />
      <path d="M8.4 8.6h7.2" />
      <path d="M8.4 11.6h4.6" />
    </>
  ),
  sparkles: (
    <>
      <path d="M10.6 4.2l1.6 4.3 4.3 1.5-4.3 1.6-1.6 4.3-1.6-4.3L4.7 10l4.3-1.5Z" />
      <path d="M18.2 14.3l.75 2.05 2.05.75-2.05.75-.75 2.05-.75-2.05-2.05-.75 2.05-.75Z" />
    </>
  ),
  family: (
    <>
      <circle cx="9" cy="8.2" r="2.7" />
      <path d="M3.6 19.4c0-3 2.3-5.1 5.4-5.1s5.4 2.1 5.4 5.1" />
      <circle cx="16.9" cy="11" r="2" />
      <path d="M14.6 19.4c.1-2.3 1.4-3.9 3.4-3.9 1.2 0 2.2.5 2.9 1.4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19.2l4.6-4.9 3.4 2.9 6.9-8.6" />
      <path d="M14.8 8.6h4.1v4.1" />
      <path d="M4 21.2h16" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M15.4 8.6l-1.9 4.9-4.9 1.9 1.9-4.9Z" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  feather: (
    <>
      <path d="M19.8 12.2a5.6 5.6 0 0 0-7.9-7.9L5 11.3V19h7.7Z" />
      <path d="M15.6 8.4L3.8 20.2" />
      <path d="M17.2 14.6H9.4" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7.4h8.2" />
      <path d="M17 7.4h3" />
      <circle cx="14.6" cy="7.4" r="2.4" />
      <path d="M4 16.6h2.4" />
      <path d="M11.2 16.6H20" />
      <circle cx="8.8" cy="16.6" r="2.4" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 20.6v-8.4" />
      <path d="M12 12.2c0-3.7 2.6-5.8 6.3-5.8 0 3.7-2.6 5.8-6.3 5.8Z" />
      <path d="M12 14.8c0-2.9-2-4.6-5.1-4.6 0 2.9 2 4.6 5.1 4.6Z" />
      <path d="M7.4 20.6h9.2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.8" y="5.2" width="16.4" height="14.8" rx="3.2" />
      <path d="M3.8 9.8h16.4" />
      <path d="M8.2 3.2v3.4" />
      <path d="M15.8 3.2v3.4" />
      <path d="M8.4 13.8h2.2" />
      <path d="M13.4 13.8h2.2" />
      <path d="M8.4 16.9h2.2" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7.6A2.6 2.6 0 0 1 6.6 5h10.2A2.6 2.6 0 0 1 19.4 7.6v10.2a2.6 2.6 0 0 1-2.6 2.6H6.6A2.6 2.6 0 0 1 4 17.8Z" />
      <path d="M4 9.2h12.4a2 2 0 0 1 2 2v2.4a2 2 0 0 1-2 2H4" />
      <circle cx="15.6" cy="12.4" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4 12h15.2" />
      <path d="M13.4 6.2L19.2 12l-5.8 5.8" />
    </>
  ),
  arrowDown: (
    <>
      <path d="M12 4.2v15" />
      <path d="M6.2 13.4L12 19.2l5.8-5.8" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17L17 7" />
      <path d="M8.2 7H17v8.8" />
    </>
  ),
  arrowLeft: (
    <>
      <path d="M20 12H4.8" />
      <path d="M10.6 6.2L4.8 12l5.8 5.8" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5.2v13.6" />
      <path d="M5.2 12h13.6" />
    </>
  ),
  check: <path d="M4.8 12.6l4.8 4.8 9.6-10.6" />,
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 11v5.4" />
      <circle cx="12" cy="7.8" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2l7 2.6v5.4c0 4.4-2.9 7.7-7 9.1-4.1-1.4-7-4.7-7-9.1V5.8Z" />
      <path d="M9.1 11.9l2.1 2.1 3.8-4.2" />
    </>
  ),
  star: <path d="M12 3.6l2.1 6.3 6.3 2.1-6.3 2.1L12 20.4l-2.1-6.3L3.6 12l6.3-2.1Z" />,
}

interface IconProps {
  name: UiIconName
  className?: string
  strokeWidth?: number
}

export function Icon({ name, className, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  )
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      className={className}
      src="/images/brand-mark.png"
      width={363}
      height={347}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  )
}

export function CloudShape({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 70" fill="currentColor" aria-hidden="true" focusable="false">
      <circle cx="36" cy="44" r="17" />
      <circle cx="60" cy="34" r="24" />
      <circle cx="86" cy="46" r="15" />
      <rect x="36" y="42" width="50" height="24" rx="12" />
    </svg>
  )
}

export function CrescentShape({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M41.5 5.8a27 27 0 1 0 17 47.2A21.5 21.5 0 1 1 41.5 5.8Z" />
    </svg>
  )
}
