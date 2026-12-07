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

const loopAnimations = (root: HTMLElement | null) =>
  Array.from(root?.querySelectorAll<HTMLElement>('.qmark') ?? []).flatMap((el) =>
    el
      .getAnimations()
      .filter((a): a is CSSAnimation => (a as CSSAnimation).animationName === 'qpop-loop')
  )

export default function PearlsHero() {
  const [scribble, setScribble] = useState<Scribble>(() => (introPlayed ? 'idle' : 'intro'))
  // the question marks play their intro pop until the first hover or until the intro ends
  const [qIntro, setQIntro] = useState(() => !introPlayed)
  // looping on hover; on leave each one finishes its current pop before the loop is removed
  const [qLoop, setQLoop] = useState(false)
  const hovered = useRef(false)
  const wordRef = useRef<HTMLSpanElement>(null)
  // the loop animations left running out after a hover; kept here because the browser stops
  // listing an animation once it has finished
  const windingDown = useRef<CSSAnimation[]>([])

  const endIntro = () => {
    setScribble(hovered.current ? 'in' : 'idle')
    setQIntro(false)
  }

  // once every question mark has finished its last pop, drop the loop so the next hover
  // starts fresh with the stagger
  const dropLoopIfDone = () => {
    if (hovered.current || windingDown.current.some((a) => a.playState !== 'finished')) return
    windingDown.current = []
    setQLoop(false)
  }

  useEffect(() => {
    // mark it played as soon as it starts, so leaving mid-intro doesn't replay it on the next page
    introPlayed = true
    // with reduced motion the intro animation never runs, so it never ends on its own
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) endIntro()
  }, [])

  const onEnter = () => {
    hovered.current = true
    if (scribble !== 'intro') setScribble('in')
    setQIntro(false)
    // pick back up any question marks that were winding down
    for (const a of windingDown.current) {
      a.effect?.updateTiming({ iterations: Infinity })
      a.play()
    }
    windingDown.current = []
    setQLoop(true)
  }

  const onLeave = () => {
    hovered.current = false
    if (scribble !== 'intro') setScribble('out')
    // let each question mark finish the pop it is in (it fades out on its own), then stop;
    // ones still waiting on their stagger delay never start
    windingDown.current = loopAnimations(wordRef.current)
    for (const a of windingDown.current) {
      const iteration = a.effect?.getComputedTiming().currentIteration
      a.effect?.updateTiming({ iterations: iteration == null ? 0 : iteration + 1 })
    }
    dropLoopIfDone()
  }

  return (
    <h1
      className={`font-hand hero-title text-3xl leading-9 text-balance text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14 dark:text-gray-100 ${qIntro ? '' : 'intro-done'} ${qLoop ? 'q-loop' : ''}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      pearls of{' '}
      <span ref={wordRef} className="relative inline-block">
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
            onAnimationEnd={(e) => {
              if (e.animationName === 'qpop-loop') dropLoopIfDone()
            }}
          >
            ?
          </span>
        ))}
      </span>{' '}
      wisdom
    </h1>
  )
}
