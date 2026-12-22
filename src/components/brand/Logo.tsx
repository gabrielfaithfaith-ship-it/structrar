import type { SVGProps } from 'react'

export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="structrar-mark-g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--logo-g1, #18324B)" />
          <stop offset="100%" stopColor="var(--logo-g2, #397CA5)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="7" fill="url(#structrar-mark-g)" />
      <g stroke="var(--logo-stroke, #F5F7F8)" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M9 22V12.2L16 8.2l7 4V22" />
        <path d="M9 15.2h14" />
        <path d="M13 22v-4.8h6V22" />
        <path d="M16 8.2v3" />
      </g>
      <path d="M9 23.6h14" stroke="var(--logo-accent, #78B5A1)" strokeWidth="1.35" strokeLinecap="square" />
      <circle cx="22.6" cy="11.2" r="1.35" fill="var(--logo-accent, #78B5A1)" />
    </svg>
  )
}

export function Logo({ showWordmark = true, className = '' }: { showWordmark?: boolean; className?: string }) {
  return (
    <span className={`logo-lockup ${className}`.trim()} aria-label="Structrar">
      <LogoMark className="logo-mark" />
      {showWordmark && <span className="logo-wordmark">Structrar</span>}
    </span>
  )
}
