import { useState } from 'react'
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function PropertyCard({ listing, style }) {
  const { isWishlisted, toggleWishlist } = useApp()
  const [imgIndex, setImgIndex] = useState(0)
  const [popping, setPopping] = useState(false)
  const liked = isWishlisted(listing.id)

  function handleHeart(e) {
    e.stopPropagation()
    toggleWishlist(listing.id)
    setPopping(true)
    setTimeout(() => setPopping(false), 350)
  }

  function nextImg(e) {
    e.stopPropagation()
    setImgIndex((i) => (i + 1) % listing.images.length)
  }
  function prevImg(e) {
    e.stopPropagation()
    setImgIndex((i) => (i - 1 + listing.images.length) % listing.images.length)
  }

  return (
    <article
      style={style}
      className="group animate-fadeUp cursor-pointer"
      tabIndex={0}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 dark:bg-night-card">
        <img
          src={listing.images[imgIndex]}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {listing.images.length > 1 && (
          <>
            <button
              onClick={prevImg}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow-pop group-hover:block hover:bg-white"
            >
              <ChevronLeft className="h-4 w-4 text-ink" />
            </button>
            <button
              onClick={nextImg}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow-pop group-hover:block hover:bg-white"
            >
              <ChevronRight className="h-4 w-4 text-ink" />
            </button>
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
              {listing.images.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    i === imgIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {listing.isGuestFavorite && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow-pop">
            Guest favorite
          </span>
        )}

        <button
          onClick={handleHeart}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3"
        >
          <Heart
            className={`h-6 w-6 drop-shadow ${popping ? 'animate-heartPop' : ''} ${
              liked ? 'fill-brand stroke-white' : 'fill-black/40 stroke-white'
            }`}
            strokeWidth={2}
          />
        </button>
      </div>

      <div className="mt-2.5 space-y-0.5">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-1 text-sm font-medium text-ink dark:text-white">
            {listing.location}
          </p>
          <span className="flex shrink-0 items-center gap-1 text-sm text-ink dark:text-white">
            <Star className="h-3.5 w-3.5 fill-ink dark:fill-white" />
            {listing.rating}
          </span>
        </div>
        <p className="line-clamp-1 text-sm text-ink-faint dark:text-gray-400">
          {listing.distance}
        </p>
        <p className="text-sm text-ink-faint dark:text-gray-400">{listing.dates}</p>
        <p className="pt-0.5 text-sm text-ink dark:text-white">
          <span className="font-semibold">₹{listing.price.toLocaleString('en-IN')}</span>{' '}
          <span className="text-ink-faint dark:text-gray-400">night</span>
        </p>
      </div>
    </article>
  )
}
