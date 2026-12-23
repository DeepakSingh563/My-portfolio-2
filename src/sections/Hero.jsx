import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiOutlineArrowDown, HiOutlineArrowUpRight, HiOutlineCommandLine } from 'react-icons/hi2'
import { PROFILE } from '../constants'
import profileImage from '../assets/images/myimg.png'

gsap.registerPlugin(ScrollTrigger)

const TYPING_LINES = [
  'Backend Developer in Progress',
  'B.Tech CSE Student',
  'Node.js | Express | MongoDB',
  'C++ DSA & GSAP Animations',
]

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0)
  const containerRef = useRef(null)
  const photoRef = useRef(null)
  const scrollCueRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const interval = setInterval(() => {
      setLineIndex((i) => (i + 1) % TYPING_LINES.length)
    }, 2600)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set('.hero-anim, .hero-frame', { opacity: 1, y: 0, scale: 1 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out', force3D: true } })

      tl.fromTo(
        '.hero-anim',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, clearProps: 'transform' }
      )

      tl.fromTo(
        '.hero-frame',
        { y: 20, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.9, clearProps: 'transform' },
        '-=0.65'
      )

      gsap.to('.hero-scroll-arrow', {
        y: 5,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      })

      gsap.to(scrollCueRef.current, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '20% top',
          scrub: true,
        },
      })

      if (hasFinePointer && photoRef.current) {
        const quickY = gsap.quickTo(photoRef.current, 'y', { duration: 0.7, ease: 'power2.out' })
        const quickX = gsap.quickTo(photoRef.current, 'x', { duration: 0.7, ease: 'power2.out' })

        const onMove = (e) => {
          const x = (e.clientX / window.innerWidth - 0.5) * 14
          const y = (e.clientY / window.innerHeight - 0.5) * 14
          quickX(x)
          quickY(y)
        }

        const el = containerRef.current
        el.addEventListener('mousemove', onMove, { passive: true })
        return () => el.removeEventListener('mousemove', onMove)
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Introduction"
      className="relative min-h-[calc(100dvh-4rem)] flex flex-col justify-between bg-bg swiss-grid-bg border-b border-border"
    >
      {/* Top Architectural Status Strip */}
      <div className="border-b border-border bg-bg/85">
        <div className="container-xl py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-text-secondary">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-text-primary font-semibold">{PROFILE.degree}</span>
            <span aria-hidden="true" className="text-text-muted">•</span>
            <span className="text-accent-soft">{TYPING_LINES[lineIndex]}</span>
          </div>
          <div className="flex items-center gap-4 text-text-muted">
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
            <span>C++ DSA</span>
          </div>
        </div>
      </div>

      {/* Main Split Architectural Hero */}
      <div className="container-xl my-auto py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left 7 Cols: Statement & Actions */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-anim inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border bg-bg-surface font-mono text-xs text-text-secondary">
              <HiOutlineCommandLine aria-hidden="true" className="text-accent-soft text-sm" />
              <span>Hello there! I&apos;m {PROFILE.fullName}</span>
            </div>

            <div className="hero-anim space-y-3">
              <h1 className="font-wide text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-text-primary leading-[1.04]">
                BACKEND SYSTEMS. <br />
                <span className="text-accent-soft">GSAP INTERFACES.</span>
              </h1>
              <p className="font-body text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
                {PROFILE.tagline}
              </p>
            </div>

            {/* Primary & Secondary Rectangular Swiss CTAs */}
            <div className="hero-anim flex flex-wrap items-center gap-3.5">
              <a
                href="#works"
                className="min-h-[48px] inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-bg hover:bg-accent-soft active:scale-[0.98] transition-[transform,background-color] duration-200"
              >
                <span>Explore Projects</span>
                <HiOutlineArrowUpRight aria-hidden="true" className="text-base" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="min-h-[48px] inline-flex items-center gap-2 rounded-md border border-border bg-bg-surface px-6 py-3 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-text-primary hover:border-accent-soft hover:text-accent-soft active:scale-[0.98] transition-[transform,border-color,color] duration-200"
              >
                <span>LinkedIn</span>
                <HiOutlineArrowUpRight aria-hidden="true" className="text-base" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="min-h-[48px] inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-text-secondary hover:text-text-primary hover:border-text-muted transition-colors duration-200"
              >
                <span>GitHub</span>
              </a>
            </div>

            {/* Philosophy Quote */}
            <blockquote className="hero-anim border-l-2 border-accent pl-4 py-1 font-mono text-xs sm:text-sm text-text-secondary italic">
              &ldquo;{PROFILE.quote}&rdquo;
            </blockquote>
          </div>

          {/* Right 5 Cols: Clean Architectural Portrait & Quick Stack Index */}
          <div className="lg:col-span-5 hero-frame">
            <div className="rounded-lg border border-border bg-bg-surface overflow-hidden shadow-2xl">
              <div className="px-4 py-2.5 border-b border-border flex items-center justify-between font-mono text-xs text-text-muted">
                <span>@DeepakSingh563</span>
                <span className="text-accent-soft font-semibold">B.TECH CSE</span>
              </div>

              <div className="relative aspect-[4/4.2] overflow-hidden bg-bg">
                <img
                  ref={photoRef}
                  src={profileImage}
                  alt={PROFILE.fullName}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_26%] scale-105 grayscale contrast-110 hover:grayscale-0 transition-[filter] duration-700 will-change-transform"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg-surface via-transparent to-transparent" />
              </div>

              <div className="p-4 border-t border-border grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-2.5 rounded bg-bg-elevated border border-border">
                  <span className="block text-text-muted text-[11px]">PRIMARY FOCUS</span>
                  <span className="text-text-primary font-semibold">Node / Express / DB</span>
                </div>
                <div className="p-2.5 rounded bg-bg-elevated border border-border">
                  <span className="block text-text-muted text-[11px]">PROBLEM SOLVING</span>
                  <span className="text-accent-soft font-semibold">DSA in C++</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Scroll Anchor */}
      <div ref={scrollCueRef} className="container-xl pb-6 flex justify-between items-center font-mono text-xs text-text-muted">
        <a
          href="#about"
          className="min-h-[40px] inline-flex items-center gap-2 hover:text-accent-soft transition-colors"
        >
          <span>SCROLL TO PROFILE</span>
          <HiOutlineArrowDown aria-hidden="true" className="hero-scroll-arrow text-accent-soft" />
        </a>
        <span className="hidden sm:inline">BUILDING &amp; LEARNING EVERY DAY</span>
      </div>
    </section>
  )
}
