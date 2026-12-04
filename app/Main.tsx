import type { CSSProperties } from 'react'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'
import NewsletterForm from 'pliny/ui/NewsletterForm'

const MAX_DISPLAY = 5

export default function Home({ posts }) {
  return (
    <>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        <div className="pt-8 pb-12 text-center md:pt-14 md:pb-16">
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
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {!posts.length && 'No posts found.'}
          {posts.slice(0, MAX_DISPLAY).map((post) => {
            const { slug, date, title, summary, tags } = post
            return (
              <li key={slug} className="py-12">
                <article>
                  <div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
                    <dl>
                      <dt className="sr-only">Published on</dt>
                      <dd className="text-sm leading-6 font-light tracking-wide text-gray-500 uppercase dark:text-gray-400">
                        <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
                      </dd>
                    </dl>
                    <div className="space-y-5 xl:col-span-3">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-2xl leading-8 font-semibold tracking-tight">
                            <Link
                              href={`/blog/${slug}`}
                              className="text-gray-900 dark:text-gray-100"
                            >
                              {title}
                            </Link>
                          </h2>
                          <div className="flex flex-wrap">
                            {tags.map((tag) => (
                              <Tag key={tag} text={tag} />
                            ))}
                          </div>
                        </div>
                        <div className="prose max-w-none text-gray-500 dark:text-gray-400">
                          {summary}
                        </div>
                      </div>
                      <div className="text-base leading-6 font-medium">
                        <Link
                          href={`/blog/${slug}`}
                          className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                          aria-label={`Read more: "${title}"`}
                        >
                          Read more &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
      {posts.length > MAX_DISPLAY && (
        <div className="flex justify-end text-base leading-6 font-medium">
          <Link
            href="/blog"
            className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
            aria-label="All posts"
          >
            All Posts &rarr;
          </Link>
        </div>
      )}
      {siteMetadata.newsletter?.provider && (
        <div className="flex items-center justify-center pt-4">
          <NewsletterForm />
        </div>
      )}
    </>
  )
}
