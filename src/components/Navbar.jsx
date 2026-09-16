import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { NAV_LINKS, PROFILE } from '../constants'
import { useScrolled } from '../hooks/useScrolled'

export default function Navbar() {
  const scrolled = useScrolled(30)
  const [open, setOpen] = useState(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-border py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-xl flex items-center justify-between" aria-label="Primary Navigation">
        {/* Brand */}
        <a
          href="#hero"
          className="font-wide text-sm sm:text-base font-bold uppercase tracking-[0.25em] text-white hover:text-accent-cyan transition-colors flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse inline-block" />
          {PROFILE.name}
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-sm tracking-widest text-text-secondary hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-3.5">
          <a
            href="/resume.pdf"
            download
            className="rounded border border-border bg-bg-cell px-4 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider text-text-secondary hover:text-white hover:border-white transition-colors"
          >
            CV
          </a>
          <a
            href="#contact"
            className="rounded bg-white px-5 py-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:bg-neutral-200 transition-colors"
          >
            CONTACT
          </a>
        </div>

        {/* Mobile Trigger */}
        <button
          className="md:hidden text-white p-1.5"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          {open ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-b border-border overflow-hidden px-6 py-5"
          >
            <ul className="flex flex-col gap-4 font-mono text-sm uppercase tracking-widest">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 text-text-secondary hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3 flex gap-3">
                <a
                  href="/resume.pdf"
                  download
                  className="w-1/2 text-center rounded border border-border py-2.5 text-sm text-white font-mono"
                >
                  CV
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="w-1/2 text-center rounded bg-white py-2.5 text-sm text-black font-mono font-bold"
                >
                  CONTACT
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
