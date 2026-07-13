import { X, Heart } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { listings } from '../data/listings'

export default function WishlistDrawer() {
  const { wishlistOpen, setWishlistOpen, wishlist, toggleWishlist } = useApp()

  if (!wishlistOpen) return null

  const saved = listings.filter((l) => wishlist.includes(l.id))

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setWishlistOpen(false)}
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-sm animate-slideIn flex-col bg-white shadow-2xl dark:bg-night-bg">
        <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-night-border">
          <h2 className="font-display text-lg font-semibold text-ink dark:text-white">
            Your wishlist
          </h2>
          <button
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-night-card"
          >
            <X className="h-5 w-5 text-ink dark:text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {saved.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <Heart className="h-10 w-10 text-ink-faint dark:text-gray-500" />
              <p className="font-medium text-ink dark:text-white">No saved stays yet</p>
              <p className="text-sm text-ink-faint dark:text-gray-400">
                Tap the heart on any home to save it here.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {saved.map((l) => (
                <li
                  key={l.id}
                  className="flex gap-3 rounded-xl border border-gray-200 p-2 dark:border-night-border"
                >
                  <img
                    src={l.images[0]}
                    alt={l.title}
                    className="h-20 w-20 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between py-0.5">
                    <div>
                      <p className="line-clamp-1 text-sm font-medium text-ink dark:text-white">
                        {l.location}
                      </p>
                      <p className="text-xs text-ink-faint dark:text-gray-400">
                        ₹{l.price.toLocaleString('en-IN')} / night
                      </p>
                    </div>
                    <button
                      onClick={() => toggleWishlist(l.id)}
                      className="self-start text-xs font-semibold text-brand hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  )
}
