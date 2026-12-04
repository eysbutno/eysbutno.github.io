'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

// A doodled on/off switch: the knob is a sun that rolls to the right and turns into a moon.
// Styles live in css/tailwind.css (.sketch-switch).
const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false)
  // Only animate the knob after a click, so on page load it just appears in its current state.
  const [animate, setAnimate] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  const dark = mounted && resolvedTheme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={() => {
        setAnimate(true)
        setTheme(dark ? 'light' : 'dark')
      }}
      className={`sketch-switch hover:text-primary-500 dark:hover:text-primary-400 flex items-center text-gray-900 dark:text-gray-100 ${
        dark ? 'is-dark' : ''
      } ${animate ? 'is-animated' : ''} ${mounted ? '' : 'invisible'}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 26"
        className="h-7 w-12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* wobbly pill track, overshooting where the pen started */}
        <path
          strokeWidth={1.5}
          d="M8.6 3.4c10.5-.6 21.3-.5 31.8.1 4.4.3 6.4 4.2 6.1 9.5-.3 5-2.9 8.5-7.3 8.7-10.6.4-21.3.6-31.8 0C3.4 21.4 1.4 17.6 1.6 12.7 1.8 7.4 4.2 3.8 8.7 3.3c1.1-.1 2.2 0 3.3.2"
        />
        <path strokeWidth={0.8} d="M4.4 15.6c.3 2 1.3 3.5 3 4.2" />
        {/* stars, only at night */}
        <g className="sketch-switch-stars" strokeWidth={1.1}>
          <path d="M10.1 8.4v2.9M8.7 9.9h2.9" />
          <path d="M17.4 14.6v2.2M16.3 15.8h2.2" />
          <path d="M8.6 16.6l.1.1" strokeWidth={1.6} />
        </g>
        <g className="sketch-switch-knob">
          <path
            strokeWidth={1.5}
            d="M14.2 7.1c3.1.5 5.1 3.2 4.8 6.2-.3 3.2-3.1 5.4-6.2 5.1-3.1-.3-5.2-3-4.9-6 .3-2.9 2.7-5.1 5.6-5.2.9 0 1.7.2 2.4.6"
          />
          {/* sun rays */}
          <path
            className="sketch-switch-rays"
            strokeWidth={1.2}
            d="M20.8 13.1l1.7-.2M18.5 18.6l1.2 1.3M7.6 18.4l-1.3 1.3M5.3 13l-1.7.2M7.5 7.6l-1.2-1.4M18.4 7.4l1.3-1.2"
          />
          {/* moon shadow */}
          <path
            className="sketch-switch-crescent"
            strokeWidth={1.2}
            d="M16.1 8.4c-2.7.8-4.3 3.4-3.8 6.2.4 2 2 3.5 4 3.8"
          />
        </g>
      </svg>
    </button>
  )
}

export default ThemeSwitch
