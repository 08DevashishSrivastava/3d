import type { CSSProperties } from 'react'

// Green crawling beetle
export function BeetleBug({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      className={`doodle-bug db-beetle ${className}`}
      style={style}
      viewBox="0 0 38 36"
      fill="none"
      aria-hidden="true"
    >
      {/* antennae */}
      <path d="M15 9C13 5 10 4 9 4M23 9C25 5 28 4 29 4" stroke="#193b2c" strokeWidth="1.8" strokeLinecap="round" />
      {/* legs */}
      <path className="db-legs" d="M9 17H4M8 23H3M10 29L6 32M29 17H34M30 23H35M28 29L32 32" stroke="#193b2c" strokeWidth="1.8" strokeLinecap="round" />
      {/* body shell */}
      <ellipse cx="19" cy="21" rx="10" ry="12" fill="#9ed1b5" stroke="#193b2c" strokeWidth="2.2" />
      <path d="M19 15V33" stroke="#193b2c" strokeWidth="1.5" strokeLinecap="round" />
      {/* eyes */}
      <g className="db-eyes">
        <circle cx="15" cy="14" r="2.6" fill="#ffffff" stroke="#193b2c" strokeWidth="1.5" />
        <circle cx="23" cy="14" r="2.6" fill="#ffffff" stroke="#193b2c" strokeWidth="1.5" />
        <circle cx="15.2" cy="14.2" r="1.1" fill="#193b2c" />
        <circle cx="23.2" cy="14.2" r="1.1" fill="#193b2c" />
      </g>
    </svg>
  )
}

// Yellow ladybug
export function LadybugBug({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      className={`doodle-bug db-ladybug ${className}`}
      style={style}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      {/* antennae */}
      <path d="M15 8L12 4M21 8L24 4" stroke="#193b2c" strokeWidth="1.8" strokeLinecap="round" />
      {/* legs */}
      <path className="db-legs" d="M8 19H3M9 26L5 29M28 19H33M27 26L31 29" stroke="#193b2c" strokeWidth="1.8" strokeLinecap="round" />
      {/* body */}
      <ellipse cx="18" cy="21" rx="10.5" ry="11" fill="#f7dc88" stroke="#193b2c" strokeWidth="2.2" />
      <path d="M18 14V32" stroke="#193b2c" strokeWidth="1.6" />
      {/* spots */}
      <circle cx="13" cy="22" r="2" fill="#193b2c" />
      <circle cx="23" cy="22" r="2" fill="#193b2c" />
      <circle cx="14" cy="27.5" r="1.5" fill="#193b2c" />
      <circle cx="22" cy="27.5" r="1.5" fill="#193b2c" />
      {/* eyes */}
      <g className="db-eyes">
        <circle cx="14.5" cy="13.5" r="2.3" fill="#ffffff" stroke="#193b2c" strokeWidth="1.4" />
        <circle cx="21.5" cy="13.5" r="2.3" fill="#ffffff" stroke="#193b2c" strokeWidth="1.4" />
        <circle cx="14.6" cy="13.7" r="1" fill="#193b2c" />
        <circle cx="21.6" cy="13.7" r="1" fill="#193b2c" />
      </g>
    </svg>
  )
}

// Small blue butterfly
export function ButterflyBug({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      className={`doodle-bug db-butterfly ${className}`}
      style={style}
      viewBox="0 0 40 34"
      fill="none"
      aria-hidden="true"
    >
      {/* wings */}
      <g className="db-wings-l">
        <path
          d="M19 16C12 5 3 8 5 17C6 22 12 22 19 18"
          fill="#9ab6f0"
          stroke="#193b2c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M19 19C12 21 9 29 14 30C18 30 19 25 19 20"
          fill="#b7cbf5"
          stroke="#193b2c"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <g className="db-wings-r">
        <path
          d="M21 16C28 5 37 8 35 17C34 22 28 22 21 18"
          fill="#9ab6f0"
          stroke="#193b2c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M21 19C28 21 31 29 26 30C22 30 21 25 21 20"
          fill="#b7cbf5"
          stroke="#193b2c"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      {/* body & antennae */}
      <rect x="18" y="12" width="4" height="14" rx="2" fill="#193b2c" />
      <path d="M19 12C17 8 15 6 14 6M21 12C23 8 25 6 26 6" stroke="#193b2c" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// Tiny flying bee
export function BeeBug({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      className={`doodle-bug db-bee ${className}`}
      style={style}
      viewBox="0 0 38 32"
      fill="none"
      aria-hidden="true"
    >
      {/* wings */}
      <ellipse className="db-bee-wing" cx="17" cy="9" rx="5.5" ry="4" transform="rotate(-18 17 9)" fill="#f8efdc" fillOpacity="0.9" stroke="#193b2c" strokeWidth="1.6" />
      <ellipse className="db-bee-wing" cx="24" cy="10" rx="5" ry="3.5" transform="rotate(18 24 10)" fill="#f8efdc" fillOpacity="0.9" stroke="#193b2c" strokeWidth="1.6" />
      {/* body */}
      <ellipse cx="19" cy="19" rx="11" ry="8" fill="#f7dc88" stroke="#193b2c" strokeWidth="2.1" />
      {/* stripes */}
      <path d="M16 11.6V26.4M22 11.8V26.2" stroke="#193b2c" strokeWidth="2.6" />
      {/* eye */}
      <g className="db-eyes">
        <circle cx="12.5" cy="17.5" r="2.2" fill="#ffffff" stroke="#193b2c" strokeWidth="1.4" />
        <circle cx="12" cy="17.7" r="1" fill="#193b2c" />
      </g>
      {/* tiny stinger */}
      <path d="M30 19L33.5 19" stroke="#193b2c" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

// Keep backward-compatible aliases for any existing imports
export const PeachBug = LadybugBug
export const MintBug = BeetleBug
export const BlueBug = ButterflyBug
