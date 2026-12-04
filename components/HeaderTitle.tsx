import type { CSSProperties } from 'react'

// Where each hand-drawn line sits around the title (% of its box) and which way it points
// (degrees, 0 = right, clockwise).
const LINES: [x: number, y: number, angle: number][] = [
  // left side
  [-7, 50, 180],
  [-4, 2, -155],
  [-4, 98, 155],
  // right side
  [107, 50, 0],
  [104, 2, -25],
  [104, 98, 25],
  // top
  [18, -32, -105],
  [40, -38, -95],
  [62, -38, -85],
  [84, -32, -75],
  // bottom
  [18, 132, 105],
  [40, 138, 95],
  [62, 138, 85],
  [84, 132, 75],
]

// Slightly misshapen strokes so the lines look hand-drawn.
const STROKES = [
  'M2 8 C 7 6.5, 12 9.5, 20 7',
  'M3 7 C 8 8.8, 13 5.8, 18 7.6',
  'M2 7.5 C 6 9.2, 14 6, 21 8',
  'M4 8.2 C 9 6.4, 12 8.6, 17 6.8',
]

const HeaderTitle = ({ title }: { title: string }) => (
  <span className="font-hand burst relative inline-block text-3xl text-gray-900 dark:text-gray-100">
    {title}
    {LINES.map(([x, y, angle], i) => (
      <svg
        key={i}
        aria-hidden="true"
        viewBox="0 0 24 15"
        className="burst-arrow"
        style={{ left: `${x}%`, top: `${y}%`, '--a': `${angle}deg` } as CSSProperties}
      >
        <path d={STROKES[i % STROKES.length]} />
      </svg>
    ))}
  </span>
)

export default HeaderTitle
