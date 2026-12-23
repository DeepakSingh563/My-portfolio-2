import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiOutlineArrowUpRight, HiOutlineMapPin } from 'react-icons/hi2'
import { ABOUT_HIGHLIGHTS, PROFILE } from '../constants'
import profilePhoto from '../assets/images/myprofphoto.jpeg'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from('.about-sticky-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('.about-row-item', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.about-rows',
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="border-b border-border py-20 sm:py-28 bg-bg"
    >
      <div className="container-xl grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Sticky Architectural Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 about-sticky-reveal">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-soft font-semibold">
              01 // ABOUT ME
            </p>
            <h2 id="about-heading" className="font-wide text-3xl sm:text-4xl font-bold tracking-tight text-text-primary leading-tight">
              Backend Minded. <br />
              <span className="text-text-muted">Motion Driven.</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed">
              {PROFILE.bio}
            </p>
          </div>

          <div className="flex items-center gap-4 pt-3 border-t border-border">
            <div className="w-14 h-14 rounded-md overflow-hidden border border-border shrink-0">
              <img
                src={profilePhoto}
                alt={PROFILE.fullName}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale contrast-115"
              />
            </div>
            <div className="min-w-0">
              <p className="font-wide text-sm font-bold text-text-primary truncate">{PROFILE.fullName}</p>
              <p className="font-mono text-xs text-accent-soft truncate">{PROFILE.degree}</p>
              <p className="font-mono text-[11px] text-text-muted inline-flex items-center gap-1 mt-0.5">
                <HiOutlineMapPin aria-hidden="true" className="text-text-muted" />
                <span>{PROFILE.location}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-border bg-bg-surface text-text-primary hover:border-accent-soft hover:text-accent-soft transition-colors"
            >
              <span>LinkedIn</span>
              <HiOutlineArrowUpRight aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-border text-text-secondary hover:border-text-muted hover:text-text-primary transition-colors"
            >
              <span>GitHub</span>
              <HiOutlineArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Scrolling Architectural Ledger */}
        <div className="lg:col-span-8 about-rows divide-y divide-border border-t border-b border-border">
          {ABOUT_HIGHLIGHTS.map((item) => (
            <div
              key={item.code}
              className="about-row-item py-6 sm:py-7 grid sm:grid-cols-12 gap-3 sm:gap-6 items-baseline hover:bg-bg-surface/70 px-3 -mx-3 rounded-md transition-colors duration-200"
            >
              <span className="sm:col-span-2 tabular-nums font-mono text-xs text-accent-soft font-semibold">
                [{item.code}]
              </span>
              <h3 className="sm:col-span-4 font-wide text-base sm:text-lg font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="sm:col-span-6 font-body text-sm sm:text-base text-text-secondary leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
