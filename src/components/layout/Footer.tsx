import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'
import { scrollToTop } from '../../lib/scroll'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-10 border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {year} <span className="text-ink">{profile.name}</span>. All rights reserved.
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-ink transition hover:text-neon"
        >
          <ArrowUp size={16} aria-hidden="true" />
          Back to top
        </button>
      </div>
    </footer>
  )
}
