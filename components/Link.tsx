/* eslint-disable jsx-a11y/anchor-has-content */
import Link from 'next/link'
import type { LinkProps } from 'next/link'
import { AnchorHTMLAttributes } from 'react'

const ArrowUpRight = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="link-arrow"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
)

type Props = LinkProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    /** also show the arrow on internal links (used for links inside post content) */
    arrow?: boolean
  }

const CustomLink = ({ href, children, arrow = false, ...rest }: Props) => {
  const isInternalLink = href && href.startsWith('/')
  const isAnchorLink = href && href.startsWith('#')

  if (isInternalLink) {
    return (
      <Link className="break-words" href={href} {...rest}>
        {children}
        {arrow && <ArrowUpRight />}
      </Link>
    )
  }

  if (isAnchorLink) {
    return (
      <a className="break-words" href={href} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <a className="break-words" target="_blank" rel="noopener noreferrer" href={href} {...rest}>
      {children}
      <ArrowUpRight />
    </a>
  )
}

export default CustomLink
