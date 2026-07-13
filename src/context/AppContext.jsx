import { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('nestara-dark') === 'true'
    } catch {
      return false
    }
  })

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('nestara-wishlist')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [wishlistOpen, setWishlistOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    try {
      localStorage.setItem('nestara-dark', String(darkMode))
    } catch {
      /* ignore storage errors (e.g. private browsing) */
    }
  }, [darkMode])

  useEffect(() => {
    try {
      localStorage.setItem('nestara-wishlist', JSON.stringify(wishlist))
    } catch {
      /* ignore storage errors */
    }
  }, [wishlist])

  function toggleWishlist(id) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const value = {
    darkMode,
    toggleDarkMode: () => setDarkMode((d) => !d),
    wishlist,
    toggleWishlist,
    isWishlisted: (id) => wishlist.includes(id),
    wishlistOpen,
    setWishlistOpen,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
