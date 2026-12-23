import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiGit,
  SiVite,
  SiFramer,
} from 'react-icons/si'
import {
  HiOutlineSparkles,
  HiOutlineCpuChip,
  HiOutlineArrowUpRight,
  HiOutlineBolt,
  HiOutlineDevicePhoneMobile,
  HiOutlineCommandLine,
  HiOutlineCodeBracket,
  HiOutlineMapPin,
  HiOutlineCog6Tooth,
  HiOutlinePause,
  HiOutlinePlay,
} from 'react-icons/hi2'
import { PROFILE } from '../constants'
import { handleSpotlightMove } from '../utils/spotlight'
import profilePhoto from '../assets/images/myprofphoto.jpeg'

gsap.registerPlugin(ScrollTrigger)

const TECH_ITEMS = [
  { name: 'React.js', icon: SiReact, color: 'text-[#61DAFB]', tag: 'Frontend' },
  { name: 'JavaScript', icon: SiJavascript, color: 'text-[#F7DF1E]', tag: 'Core' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-[#38BDF8]', tag: 'Styling' },
  { name: 'Framer Motion', icon: SiFramer, color: 'text-[#EA4C89]', tag: 'Motion' },
  { name: 'GSAP', icon: HiOutlineSparkles, color: 'text-[#88CE02]', tag: 'Kinetic' },
  { name: 'HTML5 & CSS3', icon: SiHtml5, color: 'text-[#E34F26]', tag: 'Semantic' },
  { name: 'Git & GitHub', icon: SiGit, color: 'text-[#F05032]', tag: 'VCS' },
  { name: 'Vite', icon: SiVite, color: 'text-[#646CFF]', tag: 'Build' },
  { name: 'Prompt Eng.', icon: HiOutlineCpuChip, color: 'text-[#00F0FF]', tag: 'AI' },
]

const STATS = [
  { target: 10, suffix: '+', label: 'Projects Built', icon: HiOutlineCodeBracket, color: 'text-accent-cyan' },
  { target: 100, suffix: '%', label: 'Responsive UI', icon: HiOutlineDevicePhoneMobile, color: 'text-emerald-400' },
  { target: 98, suffix: '+', label: 'Lighthouse Score', icon: HiOutlineBolt, color: 'text-amber-400' },
  { target: 2, suffix: '+ YRS', label: 'Experience', icon: HiOutlineCommandLine, color: 'text-white' },
]

export default function About() {
  const [marqueePaused, setMarqueePaused] = useState(false)
  const marqueePausedRef = useRef(false)
  const marqueeLoopRef = useRef(null)
  const sectionRef = useRef(null)
  const watermarkRef = useRef(null)
  const glowRef = useRef(null)
  const statsGridRef = useRef(null)
  const terminalRef = useRef(null)
  const marqueeRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    marqueePausedRef.current = marqueePaused
    const loop = marqueeLoopRef.current
    if (!loop) return
    gsap.to(loop, {
      timeScale: marqueePaused ? 0 : 1,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }, [marqueePaused])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    const cleanups = []

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        // Scroll-scrubbed watermark & ambient orb parallax
        gsap.to(watermarkRef.current, {
          y: 50,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })

        gsap.to(glowRef.current, {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })

        // Entrance animation on scroll
        gsap.from('.about-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        })

        // Sequential terminal code line reveal
        gsap.from('.terminal-line', {
          x: -14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: terminalRef.current,
            start: 'top 85%',
            once: true,
          },
        })

        // GSAP animated stat counters
        const counterEls = sectionRef.current?.querySelectorAll('.stat-counter') || []
        counterEls.forEach((el) => {
          const target = Number(el.dataset.target || 0)
          const suffix = el.dataset.suffix || ''
          const counter = { val: 0 }

          gsap.to(counter, {
            val: target,
            duration: 1.35,
            ease: 'power2.out',
            snap: { val: 1 },
            scrollTrigger: {
              trigger: statsGridRef.current,
              start: 'top 86%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.val)}${suffix}`
            },
          })
        })

        // Infinite Seamless Horizontal Marquee Loop for Tech Stack
        const marqueeTrack = marqueeRef.current
        const marqueeContainer = marqueeTrack?.parentElement
        if (marqueeTrack && marqueeContainer) {
          let isHovered = false
          const loop = gsap.to(marqueeTrack, {
            xPercent: -50,
            repeat: -1,
            duration: 24,
            ease: 'none',
            force3D: true,
          })
          marqueeLoopRef.current = loop

          let velocityResetTimer = null
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              if (isHovered || marqueePausedRef.current) return
              const speedBoost = Math.min(2.4, 1 + Math.abs(self.getVelocity()) / 1400)
              gsap.to(loop, { timeScale: speedBoost, duration: 0.25, overwrite: 'auto' })
              clearTimeout(velocityResetTimer)
              velocityResetTimer = setTimeout(() => {
                if (!isHovered && !marqueePausedRef.current) {
                  gsap.to(loop, { timeScale: 1, duration: 0.6, ease: 'power2.out', overwrite: 'auto' })
                }
              }, 140)
            },
          })

          const handleEnter = () => {
            isHovered = true
            if (!marqueePausedRef.current) {
              gsap.to(loop, { timeScale: 0.15, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
            }
          }
          const handleLeave = () => {
            isHovered = false
            if (!marqueePausedRef.current) {
              gsap.to(loop, { timeScale: 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
            }
          }

          marqueeContainer.addEventListener('mouseenter', handleEnter)
          marqueeContainer.addEventListener('mouseleave', handleLeave)
          cleanups.push(() => {
            clearTimeout(velocityResetTimer)
            marqueeLoopRef.current = null
            marqueeContainer.removeEventListener('mouseenter', handleEnter)
            marqueeContainer.removeEventListener('mouseleave', handleLeave)
          })
        }
      }

      // Interactive 3D tilt on editorial portrait card
      const portrait = cardRef.current
      if (portrait && hasFinePointer && !prefersReducedMotion) {
        gsap.set(portrait, { transformPerspective: 900, force3D: true })
        const quickRotY = gsap.quickTo(portrait, 'rotationY', { duration: 0.4, ease: 'power3.out' })
        const quickRotX = gsap.quickTo(portrait, 'rotationX', { duration: 0.4, ease: 'power3.out' })

        const handleMouseMove = (e) => {
          const rect = portrait.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width - 0.5
          const y = (e.clientY - rect.top) / rect.height - 0.5
          quickRotY(x * 12)
          quickRotX(-y * 12)
        }

        const handleMouseLeave = () => {
          quickRotY(0)
          quickRotX(0)
        }

        portrait.addEventListener('mousemove', handleMouseMove, { passive: true })
        portrait.addEventListener('mouseleave', handleMouseLeave)
        cleanups.push(() => {
          portrait.removeEventListener('mousemove', handleMouseMove)
          portrait.removeEventListener('mouseleave', handleMouseLeave)
        })
      }
    }, sectionRef)

    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert()
    }
  }, [])

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-heading" className="container-xl py-12 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[28rem] h-[28rem] bg-cyan-500/8 rounded-full blur-3xl pointer-events-none will-change-transform"
      />

      <div className="slide-frame flex flex-col md:flex-row relative z-10 w-full max-w-full overflow-hidden">
        {/* Scroll-Scrubbed Editorial Watermark */}
        <span ref={watermarkRef} aria-hidden="true" className="section-watermark will-change-transform">
          01
        </span>

        {/* Left Rotated Vertical Spine Bar */}
        <div aria-hidden="true" className="vertical-spine-bar hidden md:flex bg-[#050608]/90 border-r border-white/10 px-5 py-10 items-center justify-between backdrop-blur-sm shrink-0">
          <span className="font-mono text-xs text-accent-cyan font-bold tracking-widest">01</span>
          <span className="vertical-spine-text font-wide text-sm font-bold text-neutral-300 tracking-[0.4em]">
            ABOUT ME
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/70" />
        </div>

        {/* Mobile Header */}
        <div className="md:hidden bg-[#050608] border-b border-white/10 px-5 py-4 font-wide text-sm tracking-widest text-neutral-200 uppercase flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent-cyan" />
            <span>// ABOUT ME</span>
          </div>
          <span className="text-xs text-accent-cyan font-mono font-semibold">[ 01. PROFILE ]</span>
        </div>

        {/* Main Editorial Content */}
        <div className="p-6 sm:p-8 lg:p-12 flex-1 min-w-0 w-full max-w-full flex flex-col justify-between gap-9 relative z-10 overflow-hidden">
          
          {/* Top Hero-Matched Editorial Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-xs uppercase tracking-widest text-neutral-300 about-reveal">
            <span className="inline-flex items-center gap-2 text-emerald-300 font-semibold">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-400" />
              STATUS: AVAILABLE FOR PROJECTS &amp; CONTRACTS
            </span>
            <span className="text-neutral-400">// ARCHITECTURAL PROFILE</span>
          </div>

          {/* Asymmetric Bento: Bio + Terminal + Editorial 3D Portrait */}
          <div className="grid lg:grid-cols-12 gap-7 items-stretch w-full min-w-0">
            
            {/* Left 7 cols: Headline + Bio + Terminal */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 min-w-0">
              <div className="space-y-4 about-reveal">
                <h2 id="about-heading" className="font-wide text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight leading-[1.12]">
                  CRAFTING <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-accent-cyan">
                    KINETIC WEB EXPERIENCES
                  </span>
                </h2>

                <p className="font-display text-sm sm:text-base text-neutral-200 leading-relaxed max-w-xl">
                  {PROFILE.bio}
                </p>

                {/* Quick Spec Pills */}
                <div className="flex flex-wrap gap-2.5 pt-1 font-mono text-xs">
                  <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/12 text-neutral-200 inline-flex items-center gap-1.5">
                    <HiOutlineMapPin aria-hidden="true" className="text-sm text-accent-cyan shrink-0" />
                    <span>{PROFILE.location}</span>
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-accent-cyan inline-flex items-center gap-1.5 font-semibold">
                    <HiOutlineBolt aria-hidden="true" className="text-sm shrink-0" />
                    <span>60FPS Motion &amp; GSAP</span>
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/12 text-neutral-200 inline-flex items-center gap-1.5">
                    <HiOutlineCog6Tooth aria-hidden="true" className="text-sm text-neutral-300 shrink-0" />
                    <span>Clean React Systems</span>
                  </span>
                </div>
              </div>

              {/* Terminal Spec Window */}
              <div ref={terminalRef} className="about-reveal min-w-0 w-full">
                <div
                  onMouseMove={handleSpotlightMove}
                  className="spotlight-card rounded-2xl border border-white/12 bg-[#07090F]/95 overflow-hidden shadow-2xl w-full"
                >
                  <div className="px-4 py-2.5 bg-[#05060A] border-b border-white/10 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <div aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <div aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <div aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-accent-cyan/80" />
                      <span className="text-neutral-300 pl-1.5 text-xs">developer.config.ts</span>
                    </div>
                    <span className="text-accent-cyan font-semibold text-[11px]">[ TS: READY ]</span>
                  </div>

                  <div className="p-4 sm:p-5 font-mono text-xs text-neutral-200 space-y-1.5 overflow-x-auto leading-relaxed relative z-10">
                    <div className="terminal-line">
                      <span className="text-neutral-400">const</span>{' '}
                      <span className="text-accent-cyan">developer</span> = &#123;
                    </div>
                    <div className="terminal-line pl-3">
                      <span className="text-neutral-400">name:</span> <span className="text-white">&apos;{PROFILE.fullName}&apos;</span>,
                    </div>
                    <div className="terminal-line pl-3">
                      <span className="text-neutral-400">role:</span> <span className="text-emerald-300">&apos;Frontend Developer&apos;</span>,
                    </div>
                    <div className="terminal-line pl-3">
                      <span className="text-neutral-400">stack:</span> [<span className="text-accent-cyan">&apos;React&apos;</span>, <span className="text-accent-cyan">&apos;Tailwind&apos;</span>, <span className="text-accent-cyan">&apos;GSAP&apos;</span>],
                    </div>
                    <div className="terminal-line pl-3">
                      <span className="text-neutral-400">status:</span> <span className="text-emerald-300">&apos;Available for contracts&apos;</span>
                    </div>
                    <div className="terminal-line">&#125;</div>
                    <div className="terminal-line pt-1 text-accent-cyan flex items-center gap-1.5 text-xs">
                      <span aria-hidden="true">▶</span>
                      <span>vite build: 0 errors [Production Ready]</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Hero-Matched Monochrome 3D Portrait Card */}
            <div className="lg:col-span-5 about-reveal flex flex-col">
              <div
                ref={cardRef}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card hud-corner relative flex-1 min-h-[300px] lg:min-h-full rounded-2xl overflow-hidden border border-white/15 bg-[#050608] shadow-2xl group cursor-pointer will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src={profilePhoto}
                  alt={PROFILE.fullName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.88] group-hover:grayscale-0 group-hover:scale-105 transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#060709] via-[#060709]/35 to-transparent" />
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_35%,rgba(6,7,9,0.75)_95%)]" />

                {/* Top Portrait Tag */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                  <span className="px-2.5 py-1 rounded-md bg-black/80 border border-white/15 text-neutral-200 backdrop-blur-md">
                    ID // DEEPAK.01
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-black/80 border border-accent-cyan/35 text-accent-cyan backdrop-blur-md font-semibold">
                    2+ YRS EXP
                  </span>
                </div>

                {/* Bottom Overlay Identity & Direct Links */}
                <div className="absolute bottom-4 inset-x-4 space-y-3 z-10">
                  <div>
                    <p className="font-wide text-base sm:text-lg font-black uppercase tracking-wider text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono text-xs text-accent-cyan font-medium">
                      {PROFILE.title}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/15 font-mono text-xs font-bold uppercase tracking-wider">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[36px] inline-flex items-center gap-1 text-neutral-200 hover:text-accent-cyan transition-colors"
                    >
                      <span>GITHUB</span>
                      <HiOutlineArrowUpRight aria-hidden="true" className="text-xs" />
                    </a>
                    <span aria-hidden="true" className="text-neutral-600">/</span>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[36px] inline-flex items-center gap-1 text-neutral-200 hover:text-accent-cyan transition-colors"
                    >
                      <span>LINKEDIN</span>
                      <HiOutlineArrowUpRight aria-hidden="true" className="text-xs" />
                    </a>
                    <span aria-hidden="true" className="text-neutral-600">/</span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="min-h-[36px] inline-flex items-center gap-1 text-accent-cyan hover:text-white transition-colors"
                    >
                      <span>EMAIL</span>
                      <HiOutlineArrowUpRight aria-hidden="true" className="text-xs" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Cursor-Spotlight Metric Stat Boxes */}
          <div ref={statsGridRef} className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 about-reveal w-full min-w-0">
            {STATS.map((st) => {
              const Icon = st.icon
              return (
                <div
                  key={st.label}
                  onMouseMove={handleSpotlightMove}
                  className="spotlight-card p-4 sm:p-5 rounded-2xl border border-white/10 bg-[#080A10]/90 hover:border-accent-cyan/45 hover:-translate-y-0.5 transition-[transform,border-color] duration-300 ease-out shadow-lg group min-w-0"
                >
                  <div className="relative z-10 flex items-center justify-between mb-2">
                    <span
                      data-target={st.target}
                      data-suffix={st.suffix}
                      className={`stat-counter tabular-nums font-wide text-xl sm:text-2xl font-black ${st.color}`}
                    >
                      {st.target}{st.suffix}
                    </span>
                    <Icon aria-hidden="true" className={`text-lg ${st.color} group-hover:scale-110 transition-transform duration-300 ease-out`} />
                  </div>
                  <p className="relative z-10 font-mono text-xs text-neutral-300 uppercase tracking-wide truncate">
                    {st.label}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Horizontal Looping Tech Stack Carousel with Keyboard Pause Control */}
          <div className="about-reveal space-y-2.5 pt-1 w-full min-w-0 max-w-full overflow-hidden">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-wide text-xs sm:text-sm uppercase tracking-wider text-white font-bold">
                  TECH STACK
                </span>
                <span className="font-mono text-xs text-accent-cyan font-bold">
                  // {marqueePaused ? 'PAUSED' : 'LIVE LOOP'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMarqueePaused((p) => !p)}
                aria-pressed={marqueePaused}
                aria-label={marqueePaused ? 'Resume tech stack marquee' : 'Pause tech stack marquee'}
                className="min-h-[36px] px-3 py-1 rounded-lg border border-white/15 bg-white/5 hover:border-accent-cyan/60 hover:text-accent-cyan font-mono text-xs text-neutral-200 uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {marqueePaused ? (
                  <>
                    <HiOutlinePlay aria-hidden="true" className="text-sm" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <HiOutlinePause aria-hidden="true" className="text-sm" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>

            <div className="overflow-hidden relative py-2 rounded-xl border border-white/10 bg-[#06080D] [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] w-full max-w-full">
              <div
                ref={marqueeRef}
                className="flex gap-3 w-max py-1 will-change-transform"
              >
                {[...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => {
                  const Icon = item.icon
                  const isDuplicate = idx >= TECH_ITEMS.length
                  return (
                    <div
                      key={`${item.name}-${idx}`}
                      aria-hidden={isDuplicate || undefined}
                      className="rounded-xl border border-white/10 bg-[#0D1019] px-4 py-2.5 font-mono text-xs font-semibold text-white flex items-center gap-3 hover:border-accent-cyan/60 hover:bg-[#131826] transition-[border-color,background-color] duration-300 ease-out shrink-0 shadow-lg group"
                    >
                      <Icon aria-hidden="true" className={`text-lg ${item.color} group-hover:scale-110 transition-transform duration-300 ease-out`} />
                      <div>
                        <p className="tracking-wide text-white">{item.name}</p>
                        <p className="text-[10px] text-neutral-300 font-mono">{item.tag}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
