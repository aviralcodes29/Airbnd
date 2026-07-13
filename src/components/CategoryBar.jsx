import * as Icons from 'lucide-react'
import { categories } from '../data/listings'

export default function CategoryBar({ active, onSelect }) {
  return (
    <div className="sticky top-[65px] z-30 border-b border-gray-200 bg-white dark:border-night-border dark:bg-night-bg">
      <div className="mx-auto flex max-w-[1760px] gap-8 overflow-x-auto px-4 py-4 hide-scrollbar sm:px-8">
        {categories.map((cat) => {
          const Icon = Icons[cat.icon] || Icons.Home
          const isActive = active === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className={`flex shrink-0 flex-col items-center gap-2 border-b-2 pb-2.5 pt-1 text-xs font-medium transition-all ${
                isActive
                  ? 'border-ink text-ink dark:border-white dark:text-white'
                  : 'border-transparent text-ink-faint hover:border-gray-300 hover:text-ink-soft dark:text-gray-500 dark:hover:text-gray-300'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.2 : 1.8} />
              <span className="whitespace-nowrap">{cat.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
