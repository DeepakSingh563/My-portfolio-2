import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { NAV_LINKS, PROFILE } from '../constants'
import { useScrolled } from '../hooks/useScrolled'

export default function Navbar() {
  const scrolled = useScrolled(30)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#hero')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.href.replace('#', ''))]
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 py-3.5 transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
        scrolled
          ? 'bg-black/85 backdrop-blur-md border-b border-border shadow-2xl'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="container-xl flex items-center justify-between" aria-label="Primary Navigation">
        {/* Brand */}
        <a
          href="#hero"
          className="font-wide text-sm sm:text-base font-bold uppercase tracking-[0.25em] text-white hover:text-accent-cyan transition-colors duration-200 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse inline-block" />
          {PROFILE.name}
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <li key={link.href} className="relative py-1">
                <a
                  href={link.href}
                  className={`font-mono text-sm tracking-widest transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(0,240,255,0.65)]"
                  />
                )}
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-3.5">
          <a
            href="/resume.pdf"
            download
            className="rounded border border-border bg-bg-cell px-4 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider text-text-secondary hover:text-white hover:border-white active:scale-[0.98] transition-[color,border-color,transform] duration-200"
          >
            CV
          </a>
          <a
            href="#contact"
            className="rounded bg-white px-5 py-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:bg-neutral-200 active:scale-[0.98] transition-[background-color,transform] duration-200"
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

      {/* Smooth Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-accent-cyan/60 via-accent-cyan to-emerald-400 pointer-events-none"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-black/95 border-b border-border overflow-hidden px-6 py-5"
          >
            <ul className="flex flex-col gap-4 font-mono text-sm uppercase tracking-widest">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block py-1.5 transition-colors ${
                        isActive ? 'text-accent-cyan font-bold' : 'text-text-secondary hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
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
