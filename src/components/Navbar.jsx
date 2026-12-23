import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { NAV_LINKS, PROFILE } from '../constants'
import { useScrolled } from '../hooks/useScrolled'

export default function Navbar() {
  const scrolled = useScrolled(24)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#hero')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 170,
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
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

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
      className={`fixed top-0 inset-x-0 z-50 h-16 flex items-center transition-[background-color,border-color] duration-250 ease-out border-b ${
        scrolled
          ? 'bg-bg/92 backdrop-blur-md border-border'
          : 'bg-bg/65 backdrop-blur-sm border-border/50'
      }`}
    >
      <nav className="container-xl w-full flex items-center justify-between gap-4" aria-label="Primary Navigation">
        {/* Brand */}
        <a
          href="#hero"
          className="font-mono text-sm font-bold tracking-wider text-text-primary hover:text-accent-soft transition-colors flex items-center gap-2.5 min-h-[40px]"
        >
          <span aria-hidden="true" className="w-2 h-2 rounded-sm bg-accent inline-block" />
          <span>{PROFILE.fullName.toUpperCase()}</span>
        </a>

        {/* Desktop Links with Architectural Underline */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <li key={link.href} className="relative py-2">
                <a
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-mono text-xs tracking-widest transition-colors duration-200 ${
                    isActive ? 'text-accent-soft font-semibold' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-accent"
                  />
                )}
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="min-h-[38px] inline-flex items-center rounded-md border border-border bg-bg-surface px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-text-primary hover:border-text-muted transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="min-h-[38px] inline-flex items-center rounded-md bg-accent px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-bg hover:bg-accent-soft transition-colors duration-200"
          >
            Connect
          </a>
        </div>

        {/* Mobile Trigger */}
        <button
          type="button"
          className="md:hidden text-text-primary min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md hover:bg-bg-elevated transition-colors cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {open ? <HiX size={24} aria-hidden="true" /> : <HiMenu size={24} aria-hidden="true" />}
        </button>
      </nav>

      {/* Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-accent to-accent-secondary pointer-events-none"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute top-16 inset-x-0 bg-bg/95 backdrop-blur-lg border-b border-border overflow-hidden px-6 py-5"
          >
            <ul className="flex flex-col gap-1.5 font-mono text-sm uppercase tracking-widest">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`min-h-[44px] flex items-center justify-between px-3 rounded-md transition-colors ${
                        isActive
                          ? 'bg-accent/15 text-accent-soft font-bold border border-accent/35'
                          : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-sm bg-accent" />}
                    </a>
                  </li>
                )
              })}
              <li className="pt-3 flex gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-1/2 min-h-[44px] inline-flex items-center justify-center rounded-md border border-border text-sm text-text-primary font-mono hover:border-text-muted transition-colors"
                >
                  GITHUB
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="w-1/2 min-h-[44px] inline-flex items-center justify-center rounded-md bg-accent text-sm text-bg font-mono font-bold hover:bg-accent-soft transition-colors"
                >
                  CONNECT
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
