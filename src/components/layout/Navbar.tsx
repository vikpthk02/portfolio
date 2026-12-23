import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { profile } from '../../data/profile'
import { scrollToSection } from '../../lib/scroll'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'impact', label: 'Impact' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export default function Navbar() {
  const [active, setActive] = useState<string>('')
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const go = (id: string) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-neon to-violet"
        style={{ scaleX: scrollYProgress }}
      />

      <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2">
        <nav
          aria-label="Primary"
          className="glass flex items-center justify-between rounded-full px-3 py-2 pl-4 shadow-[0_0_30px_rgb(139_92_246/0.12)]"
        >
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            aria-label={`${profile.name} home`}
            className="glitch font-display text-lg font-bold text-gradient"
            data-text={profile.initials}
          >
            {profile.initials}
          </button>

          <LayoutGroup id="nav">
            <ul className="hidden items-center gap-1 md:flex">
              {LINKS.map((link) => {
                const isActive = active === link.id
                return (
                  <li key={link.id} className="relative">
                    <button
                      type="button"
                      onClick={() => go(link.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative z-10 rounded-full px-3 py-1.5 text-sm transition-colors ${
                        isActive ? 'text-white' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-neon/20 to-violet/30 ring-1 ring-neon/40"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </LayoutGroup>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="rounded-full p-2 text-ink md:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-void/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col items-center gap-6">
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <button
                    type="button"
                    onClick={() => go(link.id)}
                    className="font-display text-3xl font-bold text-ink hover:text-neon"
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
