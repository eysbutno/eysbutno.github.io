'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

// question marks in a gentle arc above "questionable": higher in the middle, varied tilt
const QMARKS = [
  { left: '15%', top: '-18%', r: '-10deg' },
  { left: '38%', top: '-32%', r: '8deg' },
  { left: '62%', top: '-32%', r: '-8deg' },
  { left: '85%', top: '-18%', r: '10deg' },
]

// The intro plays once per visit: client-side navigation keeps this module loaded, so moving
// between blog/tag pages remounts the hero without replaying it. A full reload starts fresh.
let introPlayed = false

// intro: the on-load wipe in and out; in/out: hover draws it from the left, leaving wipes it
// off toward the right; idle: hidden.
type Scribble = 'intro' | 'idle' | 'in' | 'out'

export default function PearlsHero() {
  const [scribble, setScribble] = useState<Scribble>(() => (introPlayed ? 'idle' : 'intro'))
  const hovered = useRef(false)

  const endIntro = () => setScribble(hovered.current ? 'in' : 'idle')

  useEffect(() => {
    // mark it played as soon as it starts, so leaving mid-intro doesn't replay it on the next page
    introPlayed = true
    // with reduced motion the intro animation never runs, so it never ends on its own
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) endIntro()
  }, [])

  return (
    <h1
      className={`font-hand hero-title text-3xl leading-9 text-balance text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14 dark:text-gray-100 ${scribble === 'intro' ? '' : 'intro-done'}`}
      onMouseEnter={() => {
        hovered.current = true
        if (scribble !== 'intro') setScribble('in')
      }}
      onMouseLeave={() => {
        hovered.current = false
        if (scribble !== 'intro') setScribble('out')
      }}
    >
      pearls of{' '}
      <span className="relative inline-block">
        questionable
        <svg
          aria-hidden="true"
          className="scribble"
          data-state={scribble}
          viewBox="0 0 300 24"
          preserveAspectRatio="none"
          onAnimationEnd={(e) => {
            if (e.animationName === 'wipe-in-out') endIntro()
          }}
        >
          <path
            pathLength={1}
            d="M4 12 q 9 -9 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0"
          />
        </svg>
        {QMARKS.map(({ left, top, r }, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="qmark"
            style={{ left, top, fontSize: '0.45em', '--r': r, '--i': i } as CSSProperties}
          >
            ?
          </span>
        ))}
      </span>{' '}
      wisdom
    </h1>
  )
}
