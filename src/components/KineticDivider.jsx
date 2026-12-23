import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const RIBBON_ITEMS = [
  'INTERACTIVE MOTION UI',
  'GSAP CHOREOGRAPHY',
  'REACT ARCHITECTURE',
  '60FPS PERFORMANCE',
  'SWISS CYBER PRECISION',
  'PIXEL-CRAFTED SYSTEMS',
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
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#050608] py-3.5 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#060709] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#060709] to-transparent z-10" />
      <div ref={trackRef} className="flex w-max items-center gap-8 will-change-transform">
        {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-wide text-[11px] sm:text-xs tracking-[0.3em] text-neutral-300 uppercase">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_8px_#00F0FF]" />
          </div>
        ))}
      </div>
    </div>
  )
}
