import type { CSSProperties } from 'react'

// Where each hand-drawn line sits around the title: an anchor on its box (%), pushed outward by
// a fixed offset (em) so the gap to the text is the same on every side no matter how wide the
// title is, and which way it points (degrees, 0 = right, clockwise).
const LINES: [x: number, y: number, dx: number, dy: number, angle: number][] = [
  // left side
  [0, 50, -0.75, 0, 180],
  [0, 0, -0.55, -0.2, -155],
  [0, 100, -0.55, 0.2, 155],
  // right side
  [100, 50, 0.75, 0, 0],
  [100, 0, 0.55, -0.2, -25],
  [100, 100, 0.55, 0.2, 25],
  // top
  [18, 0, 0, -0.38, -105],
  [40, 0, 0, -0.46, -95],
  [62, 0, 0, -0.46, -85],
  [84, 0, 0, -0.38, -75],
  // bottom
  [18, 100, 0, 0.38, 105],
  [40, 100, 0, 0.46, 95],
  [62, 100, 0, 0.46, 85],
  [84, 100, 0, 0.38, 75],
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
    {LINES.map(([x, y, dx, dy, angle], i) => (
      <svg
        key={i}
        aria-hidden="true"
        viewBox="0 0 24 15"
        className="burst-arrow"
        style={
          {
            left: `calc(${x}% + ${dx}em)`,
            top: `calc(${y}% + ${dy}em)`,
            '--a': `${angle}deg`,
          } as CSSProperties
        }
      >
        <path d={STROKES[i % STROKES.length]} />
      </svg>
    ))}
  </span>
)

export default HeaderTitle
