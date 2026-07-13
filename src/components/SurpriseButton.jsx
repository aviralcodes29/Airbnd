import { useState } from 'react'
import { Shuffle } from 'lucide-react'

export default function SurpriseButton({ listings, onPick }) {
  const [spinning, setSpinning] = useState(false)

  function handleClick() {
    if (spinning || listings.length === 0) return
    setSpinning(true)
    const pick = listings[Math.floor(Math.random() * listings.length)]
    onPick(pick.id)
    setTimeout(() => setSpinning(false), 600)
  }

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-30 flex items-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 active:scale-95 dark:bg-white dark:text-ink"
    >
      <Shuffle className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
      Surprise me
    </button>
  )
}
