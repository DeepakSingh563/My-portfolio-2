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

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 py-3 transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
        scrolled
          ? 'bg-black/88 backdrop-blur-md border-b border-border shadow-2xl'
          : 'bg-black/25 backdrop-blur-[2px] border-b border-transparent'
      }`}
    >
      <nav className="container-xl flex items-center justify-between gap-4" aria-label="Primary Navigation">
        {/* Brand */}
        <a
          href="#hero"
          className="font-wide text-sm sm:text-base font-bold uppercase tracking-[0.25em] text-white hover:text-accent-cyan transition-colors duration-200 flex items-center gap-2.5 min-h-[40px]"
        >
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse inline-block" />
          <span>{PROFILE.name}</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <li key={link.href} className="relative py-1.5">
                <a
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-mono text-sm tracking-widest transition-colors duration-200 py-1.5 inline-block ${
                    isActive ? 'text-white font-semibold' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(0,240,255,0.65)]"
                  />
                )}
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/resume.pdf"
            download
            className="min-h-[40px] inline-flex items-center rounded-lg border border-white/15 bg-bg-cell px-4 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider text-neutral-200 hover:text-white hover:border-white active:scale-[0.98] transition-[color,border-color,transform] duration-200"
          >
            CV
          </a>
          <a
            href="#contact"
            className="min-h-[40px] inline-flex items-center rounded-lg bg-white px-5 py-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:bg-accent-cyan active:scale-[0.98] transition-[background-color,transform] duration-200"
          >
            CONTACT
          </a>
        </div>

        {/* Mobile Trigger (44x44px touch target) */}
        <button
          type="button"
          className="md:hidden text-white min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {open ? <HiX size={24} aria-hidden="true" /> : <HiMenu size={24} aria-hidden="true" />}
        </button>
      </nav>

      {/* Smooth Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-accent-cyan/60 via-accent-cyan to-emerald-400 pointer-events-none"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-black/95 backdrop-blur-lg border-b border-border overflow-hidden px-6 py-5"
          >
            <ul className="flex flex-col gap-2 font-mono text-sm uppercase tracking-widest">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`min-h-[44px] flex items-center justify-between px-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-accent-cyan/10 text-accent-cyan font-bold border border-accent-cyan/25'
                          : 'text-neutral-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />}
                    </a>
                  </li>
                )
              })}
              <li className="pt-3 flex gap-3">
                <a
                  href="/resume.pdf"
                  download
                  className="w-1/2 min-h-[44px] inline-flex items-center justify-center rounded-lg border border-white/20 text-sm text-white font-mono hover:border-white transition-colors"
                >
                  CV
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="w-1/2 min-h-[44px] inline-flex items-center justify-center rounded-lg bg-white text-sm text-black font-mono font-bold hover:bg-accent-cyan transition-colors"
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
