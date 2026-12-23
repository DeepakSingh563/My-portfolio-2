import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROFILE } from '../constants'
import { useSmoothScroll } from '../context/SmoothScrollContext'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const { scrollTo } = useSmoothScroll()
  const footerRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from('.footer-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          once: true,
        },
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-bg border-t border-border py-10 text-text-secondary font-mono text-xs sm:text-sm">
      <div className="footer-reveal container-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <span className="text-text-primary font-bold">{PROFILE.fullName}</span>{' '}
          <span aria-hidden="true" className="text-text-muted">//</span>{' '}
          <span className="text-text-muted">{PROFILE.degree} • {PROFILE.role}</span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6 font-semibold">
          <a
            href={PROFILE.website}
            target="_blank"
            rel="noreferrer"
            className="min-h-[40px] inline-flex items-center hover:text-text-primary transition-colors"
          >
            Portfolio
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="min-h-[40px] inline-flex items-center hover:text-text-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="min-h-[40px] inline-flex items-center hover:text-text-primary transition-colors"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="Scroll back to top"
            className="min-h-[40px] inline-flex items-center text-accent-soft hover:text-text-primary uppercase cursor-pointer transition-colors"
          >
            [ Top ↑ ]
          </button>
        </nav>
      </div>
    </footer>
  )
}
