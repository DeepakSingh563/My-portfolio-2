import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROFILE } from '../constants'
import profileImage from '../assets/images/myimg.png'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef(null)
  const contentRef = useRef(null)
  const imgParallaxRef = useRef(null)
  const webParallaxRef = useRef(null)
  const devParallaxRef = useRef(null)
  const webRef = useRef(null)
  const devRef = useRef(null)
  const imgRef = useRef(null)
  const subRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([imgRef.current, webRef.current, devRef.current, subRef.current, btnRef.current], {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
        })
        gsap.set(imgRef.current, { opacity: 0.85, scale: 1.02 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out', force3D: true } })

      // GPU-composited portrait reveal (avoid expensive raster blur animation)
      tl.fromTo(
        imgRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1.02, opacity: 0.85, duration: 1.4, ease: 'power3.out' }
      )

      // Left swipe for "WEB"
      tl.fromTo(
        webRef.current,
        { x: -110, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1 },
        '-=1.15'
      )

      // Right swipe for "DEVELOPER"
      tl.fromTo(
        devRef.current,
        { x: 110, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1 },
        '-=1.0'
      )

      // Subtitle & Buttons slide up
      tl.fromTo(
        subRef.current,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75 },
        '-=0.75'
      )

      tl.fromTo(
        btnRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75 },
        '-=0.55'
      )

      // Subtle scroll-linked depth transition into the About section
      gsap.to(imgParallaxRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(contentRef.current, {
        y: -36,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Zero-allocation mouse parallax on outer wrappers via gsap.quickTo
      if (hasFinePointer) {
        const quickWebX = gsap.quickTo(webParallaxRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
        const quickWebY = gsap.quickTo(webParallaxRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
        const quickDevX = gsap.quickTo(devParallaxRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
        const quickDevY = gsap.quickTo(devParallaxRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
        const quickImgX = gsap.quickTo(imgParallaxRef.current, 'x', { duration: 1.0, ease: 'power3.out' })

        const handleMouseMove = (e) => {
          const xPos = (e.clientX / window.innerWidth - 0.5) * 18
          const yPos = (e.clientY / window.innerHeight - 0.5) * 12

          quickWebX(xPos * 0.55)
          quickWebY(yPos * 0.55)
          quickDevX(-xPos * 0.55)
          quickDevY(-yPos * 0.55)
          quickImgX(-xPos * 0.35)
        }

        window.addEventListener('mousemove', handleMouseMove, { passive: true })
        return () => window.removeEventListener('mousemove', handleMouseMove)
      }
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
      <div
        ref={imgParallaxRef}
        className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden will-change-transform"
      >
        <img
          ref={imgRef}
          src={profileImage}
          alt={PROFILE.fullName}
          fetchPriority="high"
          decoding="async"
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
      <div ref={contentRef} className="relative z-10 my-auto text-center py-6 w-full max-w-7xl mx-auto px-4 sm:px-8 will-change-transform">
        <p className="text-xs sm:text-sm md:text-base font-display uppercase tracking-[0.25em] sm:tracking-[0.35em] text-neutral-300 mb-3 sm:mb-4 font-semibold">
          welcome to my portfolio
        </p>

        {/* Big Kinetic Title: WEB (Left Swipe) + DEVELOPER (Right Swipe) */}
        <div className="py-2 mb-4 sm:mb-5 w-full flex items-center justify-center">
          <h1 className="font-wide text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-normal sm:tracking-wider text-white leading-tight drop-shadow-[0_8px_40px_rgba(0,0,0,0.95)] flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 sm:gap-4 md:gap-6 w-full">
            <span ref={webParallaxRef} className="inline-block will-change-transform shrink-0">
              <span
                ref={webRef}
                className="inline-block will-change-transform text-white"
              >
                WEB
              </span>
            </span>
            <span ref={devParallaxRef} className="inline-block will-change-transform shrink-0">
              <span
                ref={devRef}
                className="inline-block will-change-transform text-neutral-200"
              >
                DEVELOPER
              </span>
            </span>
          </h1>
        </div>

        <div ref={subRef} className="opacity-0 will-change-transform">
          <p className="font-display text-xs sm:text-sm md:text-base tracking-wider text-neutral-300 max-w-2xl mx-auto uppercase mb-8 sm:mb-10 leading-relaxed font-medium">
            {PROFILE.tagline}
          </p>
        </div>

        <div ref={btnRef} className="opacity-0 flex items-center justify-center gap-4 sm:gap-5 will-change-transform">
          <a
            href="#works"
            className="rounded-lg bg-white px-7 sm:px-8 py-3 sm:py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-black hover:bg-neutral-200 active:scale-[0.98] transition-[transform,background-color] duration-200 shadow-2xl"
          >
            VIEW WORKS
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-border bg-black/60 backdrop-blur-sm px-7 sm:px-8 py-3 sm:py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-white hover:border-white active:scale-[0.98] transition-[transform,border-color] duration-200"
          >
            CONTACT
          </a>
        </div>
      </div>
    </section>
  )
}
