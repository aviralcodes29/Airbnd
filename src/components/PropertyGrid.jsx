import PropertyCard from './PropertyCard'
import { SearchX } from 'lucide-react'

export default function PropertyGrid({ listings }) {
  if (listings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
        <SearchX className="h-10 w-10 text-ink-faint dark:text-gray-500" />
        <p className="text-lg font-medium text-ink dark:text-white">
          No stays match this category yet
        </p>
        <p className="text-sm text-ink-faint dark:text-gray-400">
          Try another category to keep exploring.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {listings.map((listing, i) => (
        <PropertyCard
          key={listing.id}
          listing={listing}
          style={{ animationDelay: `${(i % 12) * 40}ms` }}
        />
      ))}
    </div>
  )
}
