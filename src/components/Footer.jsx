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
        y: 18,
        opacity: 0,
        duration: 0.65,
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

  const scrollToTop = () => {
    scrollTo(0)
  }

  return (
    <footer ref={footerRef} className="bg-bg border-t border-border py-10 px-6 sm:px-12 text-neutral-300 font-mono text-sm">
      <div className="footer-reveal container-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <span className="text-white font-bold tracking-wide">{PROFILE.fullName}</span>{' '}
          <span aria-hidden="true" className="text-neutral-500">//</span>{' '}
          <span className="text-neutral-300">{PROFILE.title}</span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 font-semibold">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="min-h-[40px] inline-flex items-center hover:text-white transition-colors duration-200"
          >
            GITHUB
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="min-h-[40px] inline-flex items-center hover:text-white transition-colors duration-200"
          >
            LINKEDIN
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="min-h-[40px] inline-flex items-center text-white hover:text-accent-cyan uppercase cursor-pointer transition-colors duration-200 active:scale-[0.98]"
          >
            [ BACK TO TOP ↑ ]
          </button>
        </nav>
      </div>
    </footer>
  )
}
