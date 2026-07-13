import { Globe, Code2 } from 'lucide-react'

const columns = [
  {
    title: 'Support',
    links: ['Help Centre', 'Get help with a safety issue', 'AirCover', 'Anti-discrimination', 'Cancellation options'],
  },
  {
    title: 'Hosting',
    links: ['Nestara your home', 'AirCover for Hosts', 'Hosting resources', 'Community forum', 'Responsible hosting'],
  },
  {
    title: 'Nestara',
    links: ['Newsroom', 'New features', 'Careers', 'Investors', 'Gift cards'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-surface-alt dark:border-night-border dark:bg-night-card">
      <div className="mx-auto max-w-[1760px] px-4 py-10 sm:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 text-sm font-semibold text-ink dark:text-white">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-ink-soft hover:underline dark:text-gray-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-ink dark:text-white">
              Built by
            </h3>
            <a
              href="https://github.com/aviralcodes29"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-ink-soft hover:underline dark:text-gray-400"
            >
              <Code2 className="h-4 w-4" />
              aviralcodes29
            </a>
            <p className="mt-2 text-xs text-ink-faint dark:text-gray-500">
              A frontend clone project built with React &amp; Tailwind CSS.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-night-border">
        <div className="mx-auto flex max-w-[1760px] flex-col-reverse items-center justify-between gap-4 px-4 py-5 text-xs text-ink-soft sm:flex-row sm:px-8 dark:text-gray-400">
          <p>© {new Date().getFullYear()} Nestara, Inc. · Educational clone project — not affiliated with Airbnb.</p>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 font-medium">
              <Globe className="h-4 w-4" />
              English (IN)
            </button>
            <span className="font-medium">₹ INR</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
