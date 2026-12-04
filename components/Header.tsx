import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import HeaderTitle from './HeaderTitle'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

// Generated: wavy centerline with varying thickness, so it reads as a pen stroke.
const HAND_UNDERLINE_PATH =
  'M2.0 4.99 L4.4 5.10 L6.8 4.96 L9.2 4.74 L11.6 4.50 L14.0 4.31 L16.4 4.25 L18.8 4.21 L21.2 4.18 L23.6 4.17 L26.0 4.17 L28.4 4.17 L30.8 4.18 L33.2 4.17 L35.6 4.15 L38.0 4.10 L40.4 4.00 L42.8 3.84 L45.2 3.63 L47.6 3.38 L50.0 3.10 L52.4 2.84 L54.8 2.63 L57.2 2.50 L59.6 2.48 L62.0 2.56 L64.4 2.74 L66.8 2.98 L69.2 3.24 L71.6 3.48 L74.0 3.66 L76.4 3.78 L78.8 3.82 L81.2 3.82 L83.6 3.80 L86.0 3.80 L88.4 3.65 L90.8 3.55 L93.2 3.69 L95.6 3.85 L98.0 3.83 L98.0 4.39 L95.6 4.58 L93.2 5.01 L90.8 5.48 L88.4 5.79 L86.0 6.01 L83.6 6.00 L81.2 5.96 L78.8 5.88 L76.4 5.76 L74.0 5.59 L71.6 5.40 L69.2 5.18 L66.8 4.95 L64.4 4.71 L62.0 4.50 L59.6 4.32 L57.2 4.20 L54.8 4.16 L52.4 4.21 L50.0 4.36 L47.6 4.58 L45.2 4.86 L42.8 5.16 L40.4 5.44 L38.0 5.67 L35.6 5.82 L33.2 5.91 L30.8 5.93 L28.4 5.91 L26.0 5.90 L23.6 5.92 L21.2 5.99 L18.8 6.12 L16.4 6.29 L14.0 6.47 L11.6 6.49 L9.2 6.39 L6.8 6.19 L4.4 5.92 L2.0 5.75Z'

const Header = () => {
  let headerClass = 'flex items-center w-full bg-white dark:bg-gray-950 justify-between py-10'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50'
  }

  return (
    <header className={headerClass}>
      <Link href="/" aria-label={siteMetadata.headerTitle}>
        <HeaderTitle title="Justin's Page" />
      </Link>
      <div className="flex items-center space-x-4 leading-5 sm:-mr-6 sm:space-x-6">
        <div className="no-scrollbar -my-3 hidden max-w-40 items-center gap-x-4 overflow-x-auto py-3 sm:flex md:max-w-72 lg:max-w-96">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="font-hand hand-underline m-1 text-lg text-gray-900 dark:text-gray-100"
              >
                {link.title}
                <svg
                  className="hand-underline-svg text-gray-400 dark:text-gray-500"
                  viewBox="0 0 100 9"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {/* filled pen-stroke shape: uneven width, tapered ends */}
                  <path fill="currentColor" d={HAND_UNDERLINE_PATH} />
                </svg>
              </Link>
            ))}
        </div>
        <SearchButton />
        <ThemeSwitch />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
