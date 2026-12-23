import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiOutlineArrowDown, HiOutlineArrowUpRight } from 'react-icons/hi2'
import { PROFILE } from '../constants'
import profileImage from '../assets/images/myimg.png'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef(null)
  const topBarRef = useRef(null)
  const eyebrowRef = useRef(null)
  const contentRef = useRef(null)
  const imgParallaxRef = useRef(null)
  const webParallaxRef = useRef(null)
  const devParallaxRef = useRef(null)
  const webRef = useRef(null)
  const devRef = useRef(null)
  const imgRef = useRef(null)
  const subRef = useRef(null)
  const btnRef = useRef(null)
  const scrollCueRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            topBarRef.current,
            eyebrowRef.current,
            imgRef.current,
            webRef.current,
            devRef.current,
            subRef.current,
            btnRef.current,
            scrollCueRef.current,
          ],
          { opacity: 1, x: 0, y: 0, scale: 1 }
        )
        gsap.set(imgRef.current, { opacity: 0.8, scale: 1.02 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out', force3D: true } })

      // GPU-composited portrait reveal
      tl.fromTo(
        imgRef.current,
        { scale: 1.12, opacity: 0 },
        { scale: 1.02, opacity: 0.8, duration: 1.45, ease: 'power3.out' }
      )

      // Top HUD bar & eyebrow fade-slide
      tl.fromTo(
        topBarRef.current,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        '-=1.25'
      )

      tl.fromTo(
        eyebrowRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75 },
        '-=1.15'
      )

      // Left swipe for "WEB"
      tl.fromTo(
        webRef.current,
        { x: -115, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1 },
        '-=1.05'
      )

      // Right swipe for "DEVELOPER"
      tl.fromTo(
        devRef.current,
        { x: 115, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1 },
        '-=0.98'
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
        '-=0.58'
      )

      tl.fromTo(
        scrollCueRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        '-=0.4'
      )

      // Gentle continuous float on the scroll indicator
      gsap.to('.hero-scroll-arrow', {
        y: 6,
        duration: 1.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      })

      // Fade out scroll indicator as soon as user starts scrolling
      gsap.to(scrollCueRef.current, {
        opacity: 0,
        y: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '18% top',
          scrub: true,
        },
      })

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
      aria-label="Introduction"
      className="relative min-h-[92dvh] flex flex-col justify-between overflow-hidden bg-bg text-text-primary px-6 sm:px-12 py-8 sm:py-10 border-b border-border select-none"
    >
      {/* Background High-Contrast Portrait with Scrim for >= 4.5:1 Text Contrast */}
      <div
        ref={imgParallaxRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden will-change-transform"
      >
        <img
          ref={imgRef}
          src={profileImage}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-[center_38%] sm:object-[center_36%] origin-center grayscale contrast-110 brightness-[0.86] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/45 to-bg/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_44%,rgba(6,7,9,0.28)_25%,rgba(6,7,9,0.88)_85%)]" />
      </div>

      {/* Top Header Tag */}
      <div
        ref={topBarRef}
        className="relative z-10 flex justify-between items-center text-xs sm:text-sm font-mono tracking-widest text-neutral-300 border-b border-white/10 pb-3 opacity-0"
      >
        <span className="flex items-center gap-2.5">
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
          <span className="text-white font-bold tracking-wider">{PROFILE.name.toUpperCase()}</span>
        </span>
        <span className="font-mono text-neutral-300">PORTFOLIO // 2026</span>
      </div>

      {/* Center Typographic Focal Point with Left & Right Swipe */}
      <div ref={contentRef} className="relative z-10 my-auto text-center py-6 w-full max-w-7xl mx-auto px-2 sm:px-8 will-change-transform">
        <div
          ref={eyebrowRef}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 border border-white/15 backdrop-blur-md text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-neutral-200 mb-5 font-medium opacity-0"
        >
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Available for frontend roles &amp; contracts</span>
        </div>

        {/* Big Kinetic Title: WEB (Left Swipe) + DEVELOPER (Right Swipe) */}
        <div className="py-2 mb-4 sm:mb-5 w-full flex items-center justify-center">
          <h1 className="font-wide text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-normal sm:tracking-wider text-white leading-tight drop-shadow-[0_10px_36px_rgba(0,0,0,0.95)] flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 sm:gap-4 md:gap-6 w-full">
            <span ref={webParallaxRef} className="inline-block will-change-transform shrink-0">
              <span
                ref={webRef}
                className="inline-block will-change-transform text-white opacity-0"
              >
                WEB
              </span>
            </span>
            <span ref={devParallaxRef} className="inline-block will-change-transform shrink-0">
              <span
                ref={devRef}
                className="inline-block will-change-transform text-neutral-100 opacity-0"
              >
                DEVELOPER
              </span>
            </span>
          </h1>
        </div>

        <div ref={subRef} className="opacity-0 will-change-transform">
          <p className="font-display text-sm sm:text-base md:text-lg tracking-wide text-neutral-200 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            {PROFILE.tagline}
          </p>
        </div>

        <div ref={btnRef} className="opacity-0 flex flex-wrap items-center justify-center gap-4 will-change-transform">
          <a
            href="#works"
            className="min-h-[48px] inline-flex items-center gap-2 rounded-xl bg-white px-7 sm:px-8 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-black hover:bg-accent-cyan active:scale-[0.98] transition-[transform,background-color] duration-200 shadow-2xl"
          >
            <span>VIEW WORKS</span>
            <HiOutlineArrowUpRight aria-hidden="true" className="text-base" />
          </a>
          <a
            href="#contact"
            className="min-h-[48px] inline-flex items-center rounded-xl border border-white/25 bg-black/65 backdrop-blur-md px-7 sm:px-8 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-white hover:border-accent-cyan hover:text-accent-cyan active:scale-[0.98] transition-[transform,border-color,color] duration-200"
          >
            CONTACT ME
          </a>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div
        ref={scrollCueRef}
        className="relative z-10 flex justify-center pt-2 opacity-0"
      >
        <a
          href="#about"
          className="min-h-[44px] px-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-neutral-300 hover:text-accent-cyan transition-colors duration-200"
        >
          <span>SCROLL TO EXPLORE</span>
          <HiOutlineArrowDown aria-hidden="true" className="hero-scroll-arrow text-sm text-accent-cyan" />
        </a>
      </div>
    </section>
  )
}
