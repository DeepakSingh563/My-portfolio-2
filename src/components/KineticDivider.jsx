import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const RIBBON_ITEMS = [
  { text: 'AURORA INTERFACES', italic: false },
  { text: 'motion driven', italic: true },
  { text: 'REACT ARCHITECTURE', italic: false },
  { text: 'gsap choreography', italic: true },
  { text: 'BENTO SYSTEMS', italic: false },
  { text: '60fps precision', italic: true },
]

export default function KineticDivider() {
  const trackRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: 'none',
        force3D: true,
      })

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = Math.min(2.6, 1 + Math.abs(self.getVelocity()) / 1200)
          gsap.to(tween, { timeScale: boost, duration: 0.25, overwrite: 'auto' })
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#0A0B11] py-3.5 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#07070B] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#07070B] to-transparent z-10" />
      <div ref={trackRef} className="flex w-max items-center gap-8 will-change-transform">
        {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
          <div key={`${item.text}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span
              className={
                item.italic
                  ? 'font-serif italic text-base sm:text-lg text-accent-soft tracking-normal'
                  : 'font-wide text-[11px] sm:text-xs font-bold tracking-[0.26em] text-neutral-200 uppercase'
              }
            >
              {item.text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent to-accent-indigo shadow-[0_0_8px_rgba(255,92,53,0.7)]" />
          </div>
        ))}
      </div>
    </div>
  )
}
