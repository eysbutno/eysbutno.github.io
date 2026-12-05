import type { CSSProperties } from 'react'
import { readFileSync } from 'fs'
import path from 'path'
import { genPageMetadata } from 'app/seo'
import { ArrowUpRight } from '@/components/Link'

export const metadata = genPageMetadata({ title: 'Resume' })

const RESUME_PDF = `${process.env.BASE_PATH ?? ''}/resume.pdf`

// "last updated" comes from the date LaTeX stamps into the pdf (/ModDate), read at build time,
// so it tracks the actual resume rather than whenever the site was last deployed
function resumeUpdated(): string | null {
  try {
    const raw = readFileSync(path.join(process.cwd(), 'public', 'resume.pdf'), 'latin1')
    const m = raw.match(/\/(?:ModDate|CreationDate)\s*\(D:(\d{4})(\d{2})(\d{2})/)
    if (!m) return null
    const date = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    })
  } catch {
    return null
  }
}

// a few wobbly hand-drawn arrows, each with its own tilt and size
const ARROWS = [
  { r: '-14deg', h: '3.25rem' },
  { r: '6deg', h: '4.5rem' },
  { r: '-4deg', h: '3.75rem' },
  { r: '16deg', h: '3rem' },
]

const DownArrow = ({ style }: { style: CSSProperties }) => (
  <svg
    viewBox="0 0 40 80"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="resume-arrow w-auto text-gray-700 dark:text-gray-300"
    style={style}
    aria-hidden="true"
  >
    <path d="M21 3c-9 9 9 17 0 27s-8 19 0 27c3 4 1 10-1 15" />
    <path d="M11.5 61.5c3.4 3.6 5.9 7.3 8.6 11.3 2.4-4.6 5.4-8.4 8.7-12.3" />
  </svg>
)

export default function Resume() {
  const updated = resumeUpdated()
  return (
    <div className="hand-divide-y">
      <div className="space-y-2 pt-6 pb-8 text-center md:space-y-5">
        <h1 className="font-hand text-3xl leading-9 font-normal text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          resume
        </h1>
      </div>
      <div className="flex flex-col items-center pt-8 pb-8">
        <p className="font-hand text-center text-xl text-gray-900 dark:text-gray-100">
          yet another jake's resume, give or take.
        </p>
        <p className="prose dark:prose-invert mt-2 text-center">
          <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer">
            open it in a pdf viewer
            <ArrowUpRight />
          </a>
        </p>
        {updated && (
          <p className="italic mt-1 text-center text-xs text-gray-500 dark:text-gray-400">
            last updated: {updated.toLowerCase()}
          </p>
        )}
        <div className="mt-6 mb-4 flex items-end gap-6 sm:gap-10">
          {ARROWS.map(({ r, h }) => (
            <DownArrow key={r} style={{ '--r': r, height: h } as CSSProperties} />
          ))}
        </div>
        <object
          data={RESUME_PDF}
          type="application/pdf"
          aria-label="Resume (PDF)"
          className="aspect-[8.5/11] w-full max-w-3xl rounded-md border border-gray-200 dark:border-gray-700"
        >
          <p className="p-6 text-center text-gray-500 dark:text-gray-400">
            looks like your browser won't show the pdf here. the link above should work.
          </p>
        </object>
      </div>
    </div>
  )
}
