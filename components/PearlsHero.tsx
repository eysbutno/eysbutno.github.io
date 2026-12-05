import type { CSSProperties } from 'react'

export default function PearlsHero() {
  return (
    <h1 className="font-hand hero-title text-[clamp(1.75rem,7vw,3.5rem)] leading-tight text-balance text-gray-900 dark:text-gray-100">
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
        <span
          aria-hidden="true"
          className="qmark"
          style={
            {
              left: '-14%',
              top: '-30%',
              '--r': '-18deg',
              fontSize: '0.5em',
              '--i': 0,
            } as CSSProperties
          }
        >
          ?
        </span>
        <span
          aria-hidden="true"
          className="qmark"
          style={
            {
              left: '22%',
              top: '-62%',
              '--r': '10deg',
              fontSize: '0.38em',
              '--i': 1,
            } as CSSProperties
          }
        >
          ?
        </span>
        <span
          aria-hidden="true"
          className="qmark"
          style={
            {
              left: '62%',
              top: '-58%',
              '--r': '-8deg',
              fontSize: '0.45em',
              '--i': 2,
            } as CSSProperties
          }
        >
          ?
        </span>
        <span
          aria-hidden="true"
          className="qmark"
          style={
            {
              left: '99%',
              top: '-34%',
              '--r': '16deg',
              fontSize: '0.55em',
              '--i': 3,
            } as CSSProperties
          }
        >
          ?
        </span>
        <span
          aria-hidden="true"
          className="qmark"
          style={
            {
              left: '104%',
              top: '52%',
              '--r': '-10deg',
              fontSize: '0.35em',
              '--i': 4,
            } as CSSProperties
          }
        >
          ?
        </span>
        <span
          aria-hidden="true"
          className="qmark"
          style={
            {
              left: '-11%',
              top: '58%',
              '--r': '12deg',
              fontSize: '0.35em',
              '--i': 5,
            } as CSSProperties
          }
        >
          ?
        </span>
      </span>{' '}
      wisdom
    </h1>
  )
}
