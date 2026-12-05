'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import HandUnderline from '@/components/HandUnderline'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
  hero?: ReactNode
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const segments = pathname.split('/')
  const lastSegment = segments[segments.length - 1]
  const basePath = pathname
    .replace(/^\//, '') // Remove leading slash
    .replace(/\/page\/\d+\/?$/, '') // Remove any trailing /page
    .replace(/\/$/, '') // Remove trailing slash
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <div className="space-y-2 pt-6 pb-8 md:space-y-5">
      <nav className="flex justify-between">
        {!prevPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!prevPage}>
            Previous
          </button>
        )}
        {prevPage && (
          <Link
            href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
            rel="prev"
          >
            Previous
          </Link>
        )}
        <span>
          {currentPage} of {totalPages}
        </span>
        {!nextPage && (
          <button className="cursor-auto disabled:opacity-50" disabled={!nextPage}>
            Next
          </button>
        )}
        {nextPage && (
          <Link href={`/${basePath}/page/${currentPage + 1}`} rel="next">
            Next
          </Link>
        )}
      </nav>
    </div>
  )
}

// little hand-drawn arrow marking the current page in the sidebar
const HandArrow = () => (
  <svg
    viewBox="0 0 20 12"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-3 w-5 shrink-0"
    aria-hidden="true"
  >
    <path d="M1.5 6.6c4.8-.6 9.9-.4 15.2-.3M12.2 2.2c1.7 1.2 3.1 2.6 4.6 4-1.4 1.4-3 2.6-4.4 4.1" />
  </svg>
)

interface SidebarItemProps {
  href: string
  label: string
  active: boolean
  count?: number
  className?: string
  ariaLabel?: string
}

function SidebarItem({
  href,
  label,
  active,
  count,
  className = 'text-lg',
  ariaLabel,
}: SidebarItemProps) {
  const countEl = count !== undefined && (
    <span className="ml-1.5 text-sm text-gray-300 dark:text-gray-600">{count}</span>
  )
  if (active) {
    return (
      <span
        className={`font-hand flex items-center gap-2 text-gray-900 dark:text-gray-100 ${className}`}
        aria-current="page"
      >
        <HandArrow />
        <span>
          {label}
          {countEl}
        </span>
      </span>
    )
  }
  return (
    <div className="pl-7">
      <Link
        href={href}
        aria-label={ariaLabel}
        className={`font-hand hand-underline text-gray-400 transition-colors hover:text-gray-900 dark:text-gray-500 dark:hover:text-gray-100 ${className}`}
      >
        {label}
        {countEl}
        <HandUnderline />
      </Link>
    </div>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
  hero,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <>
      <div className={hero ? 'hand-divide-y' : undefined}>
        {hero ? (
          <div className="pt-6 pb-8 text-center">{hero}</div>
        ) : (
          <div className="pt-6 pb-6">
            <h1 className="font-hand text-3xl leading-9 font-normal text-gray-900 sm:hidden sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
              {title}
            </h1>
          </div>
        )}
        <div className={`flex sm:space-x-24 ${hero ? 'pt-6' : ''}`}>
          <div className="hand-rule-r hidden h-full max-w-[240px] min-w-[240px] sm:block">
            <nav className="max-h-screen overflow-auto pt-5 pr-8 pb-3" aria-label="Tags">
              <SidebarItem
                href="/blog"
                active={pathname.startsWith('/blog')}
                className="text-xl leading-6"
                label="all posts"
              />
              <ul className="mt-4 space-y-2">
                {sortedTags.map((t) => (
                  <li key={t}>
                    <SidebarItem
                      href={`/tags/${slug(t)}`}
                      active={decodeURI(pathname.split('/tags/')[1]) === slug(t)}
                      label={t}
                      count={tagCounts[t]}
                      ariaLabel={`View posts tagged ${t}`}
                    />
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div>
            <ul>
              {displayPosts.map((post) => {
                const { path, date, title, summary, tags } = post
                return (
                  <li key={path} className="py-5">
                    <article className="flex flex-col space-y-2 xl:space-y-0">
                      <dl>
                        <dt className="sr-only">Published on</dt>
                        <dd className="text-base leading-6 font-medium text-gray-500 dark:text-gray-400">
                          <time dateTime={date} suppressHydrationWarning>
                            {formatDate(date, siteMetadata.locale)}
                          </time>
                        </dd>
                      </dl>
                      <div className="space-y-3">
                        <div>
                          <h2 className="text-2xl leading-8 font-bold tracking-tight">
                            <Link href={`/${path}`} className="text-gray-900 dark:text-gray-100">
                              {title}
                            </Link>
                          </h2>
                          <div className="flex flex-wrap">
                            {tags?.map((tag) => <Tag key={tag} text={tag} />)}
                          </div>
                        </div>
                        <div className="prose max-w-none text-gray-500 dark:text-gray-400">
                          {summary}
                        </div>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
            {pagination && pagination.totalPages > 1 && (
              <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
            )}
          </div>
        </div>
      </div>
    </>
  )
}
