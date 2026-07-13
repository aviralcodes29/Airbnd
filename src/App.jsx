import { useMemo, useState } from 'react'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import CategoryBar from './components/CategoryBar'
import PropertyCard from './components/PropertyCard'
import WishlistDrawer from './components/WishlistDrawer'
import Footer from './components/Footer'
import SurpriseButton from './components/SurpriseButton'
import { listings } from './data/listings'
import { SearchX } from 'lucide-react'

function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [highlighted, setHighlighted] = useState(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return listings
    if (activeCategory === 'trending') {
      return [...listings].sort((a, b) => b.rating - a.rating)
    }
    return listings.filter((l) => l.category === activeCategory)
  }, [activeCategory])

  function handleSurprise(id) {
    setActiveCategory('all')
    setHighlighted(id)
    setTimeout(() => {
      document
        .getElementById(`listing-${id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
    setTimeout(() => setHighlighted(null), 2200)
  }

  return (
    <div className="min-h-screen bg-white font-body dark:bg-night-bg">
      <Navbar />
      <CategoryBar active={activeCategory} onSelect={setActiveCategory} />

      <main className="mx-auto max-w-[1760px] px-4 py-6 sm:px-8">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
            <SearchX className="h-10 w-10 text-ink-faint dark:text-gray-500" />
            <p className="text-lg font-medium text-ink dark:text-white">
              No stays match this category yet
            </p>
            <p className="text-sm text-ink-faint dark:text-gray-400">
              Try another category to keep exploring.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {filtered.map((listing, i) => (
              <div
                id={`listing-${listing.id}`}
                key={listing.id}
                className={`rounded-2xl transition-shadow duration-300 ${
                  highlighted === listing.id
                    ? 'ring-4 ring-brand ring-offset-4 dark:ring-offset-night-bg'
                    : ''
                }`}
              >
                <PropertyCard
                  listing={listing}
                  style={{ animationDelay: `${(i % 12) * 40}ms` }}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      <SurpriseButton listings={listings} onPick={handleSurprise} />
      <Footer />
      <WishlistDrawer />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <HomePage />
    </AppProvider>
  )
}
