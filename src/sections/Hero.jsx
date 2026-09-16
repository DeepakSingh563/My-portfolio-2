import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { PROFILE } from '../constants'
import profileImage from '../assets/images/myimg.png'

export default function Hero() {
  const containerRef = useRef(null)
  const webRef = useRef(null)
  const devRef = useRef(null)
  const imgRef = useRef(null)
  const subRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      // Background image cinematic reveal & perfect face framing
      tl.fromTo(
        imgRef.current,
        { scale: 1.15, filter: 'blur(8px)', opacity: 0 },
        { scale: 1.02, filter: 'blur(0px)', opacity: 0.85, duration: 1.6 }
      )

      // Left swipe for "WEB"
      tl.fromTo(
        webRef.current,
        { x: -140, opacity: 0, filter: 'blur(12px)' },
        { x: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2 },
        '-=1.3'
      )

      // Right swipe for "DEVELOPER"
      tl.fromTo(
        devRef.current,
        { x: 140, opacity: 0, filter: 'blur(12px)' },
        { x: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2 },
        '-=1.1'
      )

      // Subtitle & Buttons slide up
      tl.fromTo(
        subRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.8'
      )

      tl.fromTo(
        btnRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.6'
      )

      // Subtle mousemove parallax effect on WEB & DEVELOPER
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e
        const xPos = (clientX / window.innerWidth - 0.5) * 18
        const yPos = (clientY / window.innerHeight - 0.5) * 12

        gsap.to(webRef.current, {
          x: xPos * 0.6,
          y: yPos * 0.6,
          duration: 0.6,
          ease: 'power1.out',
        })

        gsap.to(devRef.current, {
          x: -xPos * 0.6,
          y: -yPos * 0.6,
          duration: 0.6,
          ease: 'power1.out',
        })

        gsap.to(imgRef.current, {
          x: -xPos * 0.3,
          y: -yPos * 0.3,
          duration: 1,
          ease: 'power1.out',
        })
      }

      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-bg text-text-primary px-6 sm:px-12 py-10 border-b border-border select-none"
    >
      {/* Background High-Contrast Portrait (Optimally Aligned & Framed on Face) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <img
          ref={imgRef}
          src={profileImage}
          alt={PROFILE.fullName}
          className="w-full h-full object-cover object-[center_38%] sm:object-[center_36%] origin-center grayscale contrast-110 brightness-[0.92] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-bg/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_40%,transparent_35%,rgba(6,7,9,0.8)_85%)]" />
      </div>

      {/* Top Header Tag */}
      <div className="relative z-10 flex justify-between items-center text-xs sm:text-sm font-mono tracking-widest text-text-secondary border-b border-border/50 pb-3">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
          <span className="text-white font-bold tracking-wider">{PROFILE.name.toUpperCase()}</span>
        </span>
        <span className="font-mono text-neutral-400">PORTFOLIO // 2026</span>
      </div>

      {/* Center Typographic Focal Point with Left & Right Swipe */}
      <div className="relative z-10 my-auto text-center py-6 w-full max-w-7xl mx-auto px-4 sm:px-8">
        <p className="text-xs sm:text-sm md:text-base font-display uppercase tracking-[0.25em] sm:tracking-[0.35em] text-neutral-300 mb-3 sm:mb-4 font-semibold">
          welcome to my portfolio
        </p>

        {/* Big Kinetic Title: WEB (Left Swipe) + DEVELOPER (Right Swipe) */}
        <div className="py-2 mb-4 sm:mb-5 w-full flex items-center justify-center">
          <h1 className="font-wide text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-normal sm:tracking-wider text-white leading-tight drop-shadow-[0_8px_40px_rgba(0,0,0,0.95)] flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 sm:gap-4 md:gap-6 w-full">
            <span
              ref={webRef}
              className="inline-block will-change-transform text-white shrink-0"
            >
              WEB
            </span>
            <span
              ref={devRef}
              className="inline-block will-change-transform text-neutral-200 shrink-0"
            >
              DEVELOPER
            </span>
          </h1>
        </div>

        <div ref={subRef} className="opacity-0">
          <p className="font-display text-xs sm:text-sm md:text-base tracking-wider text-neutral-300 max-w-2xl mx-auto uppercase mb-8 sm:mb-10 leading-relaxed font-medium">
            {PROFILE.tagline}
          </p>
        </div>

        <div ref={btnRef} className="opacity-0 flex items-center justify-center gap-4 sm:gap-5">
          <a
            href="#works"
            className="rounded-lg bg-white px-7 sm:px-8 py-3 sm:py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-black hover:bg-neutral-200 transition-colors shadow-2xl"
          >
            VIEW WORKS
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-border bg-black/60 backdrop-blur-sm px-7 sm:px-8 py-3 sm:py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-white hover:border-white transition-colors"
          >
            CONTACT
          </a>
        </div>
      </div>
    </section>
  )
}