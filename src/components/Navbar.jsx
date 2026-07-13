import { useState } from 'react'
import { Search, Menu, CircleUserRound, Moon, Sun, Heart, Home } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { darkMode, toggleDarkMode, wishlist, setWishlistOpen } = useApp()
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-night-border dark:bg-night-bg/95">
      <div className="mx-auto flex max-w-[1760px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2 text-brand">
          <Home className="h-7 w-7 fill-brand stroke-brand" strokeWidth={1.5} />
          <span className="hidden font-display text-xl font-bold tracking-tight sm:block">
            nestara
          </span>
        </a>

        {/* Search pill */}
        <button
          onClick={() => setSearchFocused((f) => !f)}
          className={`flex flex-1 items-center justify-between rounded-full border border-gray-200 py-2 pl-5 pr-2 shadow-pop transition-shadow hover:shadow-card sm:flex-none dark:border-night-border ${
            searchFocused ? 'ring-1 ring-ink dark:ring-gray-500' : ''
          }`}
        >
          <div className="flex items-center divide-x divide-gray-200 text-sm dark:divide-night-border">
            <span className="px-3 font-semibold text-ink first:pl-0 dark:text-white">
              Anywhere
            </span>
            <span className="px-3 font-semibold text-ink dark:text-white">
              Any week
            </span>
            <span className="hidden px-3 text-ink-faint sm:inline dark:text-gray-400">
              Add guests
            </span>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white">
            <Search className="h-4 w-4" strokeWidth={2.5} />
          </span>
        </button>

        {/* Right controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="rounded-full p-2.5 text-ink-soft transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-night-card"
            title="Toggle theme"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setWishlistOpen(true)}
            aria-label="Open wishlist"
            className="relative rounded-full p-2.5 text-ink-soft transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-night-card"
            title="Wishlist"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </button>

          <button className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-gray-100 sm:block dark:text-gray-300 dark:hover:bg-night-card">
            Host a home
          </button>

          <button className="flex items-center gap-2 rounded-full border border-gray-200 py-1.5 pl-2.5 pr-1.5 shadow-pop transition-shadow hover:shadow-card dark:border-night-border">
            <Menu className="h-4 w-4 text-ink dark:text-white" />
            <CircleUserRound className="h-6 w-6 text-ink-faint dark:text-gray-400" />
          </button>
        </div>
      </div>
    </header>
  )
}
