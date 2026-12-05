import type { CSSProperties } from 'react'

// question marks in one row just above "questionable": same height and size, varied tilt
const QMARKS = [
  { left: '-6%', r: '-14deg' },
  { left: '18%', r: '10deg' },
  { left: '41%', r: '-8deg' },
  { left: '64%', r: '12deg' },
  { left: '86%', r: '-10deg' },
  { left: '106%', r: '14deg' },
]

export default function PearlsHero() {
  return (
    <h1 className="font-hand hero-title text-3xl leading-9 text-balance text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14 dark:text-gray-100">
      pearls of{' '}
      <span className="relative inline-block">
        questionable
        <svg
          aria-hidden="true"
          className="scribble"
          viewBox="0 0 300 24"
          preserveAspectRatio="none"
        >
          <path
            pathLength={1}
            d="M4 12 q 9 -9 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0"
          />
        </svg>
        {QMARKS.map(({ left, r }, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="qmark"
            style={{ left, top: '-12%', fontSize: '0.45em', '--r': r, '--i': i } as CSSProperties}
          >
            ?
          </span>
        ))}
      </span>{' '}
      wisdom
    </h1>
  )
}
