import { Link } from 'react-router-dom'

export function BrandMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sagar-mark-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#246BFD" />
          <stop offset="100%" stopColor="#8055FF" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#151B2B" stroke="rgba(255,255,255,.12)" strokeWidth="1.5" />
      <path
        d="M43 19H26a9.5 9.5 0 0 0 0 19h12a9.5 9.5 0 0 1 0 19H21"
        fill="none"
        stroke="url(#sagar-mark-gradient)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="45" cy="46" r="2.8" fill="#246BFD" />
    </svg>
  )
}

export default function Brand({ light = false, compact = false }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="SAGAR home">
      <BrandMark className={compact ? 'h-8 w-8' : 'h-9 w-9 transition-transform duration-300 group-hover:scale-105'} />
      {!compact && (
        <span className={`font-display text-[1.35rem] font-bold tracking-[0.28em] ${light ? 'text-[#090B12]' : 'text-white'}`}>
          SAGAR
        </span>
      )}
    </Link>
  )
}
