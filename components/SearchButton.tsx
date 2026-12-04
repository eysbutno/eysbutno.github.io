import { AlgoliaButton } from 'pliny/search/AlgoliaButton'
import { KBarButton } from 'pliny/search/KBarButton'
import siteMetadata from '@/data/siteMetadata'

const SearchButton = () => {
  if (
    siteMetadata.search &&
    (siteMetadata.search.provider === 'algolia' || siteMetadata.search.provider === 'kbar')
  ) {
    const SearchButtonWrapper =
      siteMetadata.search.provider === 'algolia' ? AlgoliaButton : KBarButton

    return (
      <SearchButtonWrapper aria-label="Search" className="flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.6}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="icon-wiggle hover:text-primary-500 dark:hover:text-primary-400 block h-6 w-6 -translate-y-px text-gray-900 dark:text-gray-100"
        >
          {/* hand-drawn magnifier: slightly lumpy, overshooting loop + wobbly handle */}
          <path d="M9.4 3.9C5.6 4.8 3.1 8.2 3.5 12c.4 3.9 3.8 6.6 7.7 6.3 3.8-.3 6.9-3.5 6.6-7.5-.2-3.9-3.4-7-7.5-6.9-1.6.1-3 .6-4.2 1.5" />
          <path d="M5.1 9.3c-.6 2.9.6 5.9 3.4 7.2" strokeWidth={1} />
          <path d="M15.6 16.2c1.4 1.3 2.8 2.9 4.3 4.6M16.6 15.5c1.3 1.5 2.6 3 4 4.4" />
        </svg>
      </SearchButtonWrapper>
    )
  }
}

export default SearchButton
