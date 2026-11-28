import { useEffect, useRef } from 'react'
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
} from 'react-icons/hi2'
import { PROFILE } from '../constants'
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
  { value: '10+', label: 'Projects Built', icon: HiOutlineCodeBracket, color: 'text-accent-cyan' },
  { value: '100%', label: 'Responsive UI', icon: HiOutlineDevicePhoneMobile, color: 'text-emerald-400' },
  { value: '98+', label: 'Lighthouse Score', icon: HiOutlineBolt, color: 'text-amber-400' },
  { value: '2+ YRS', label: 'Experience', icon: HiOutlineCommandLine, color: 'text-purple-400' },
]

export default function About() {
  const sectionRef = useRef(null)
  const marqueeRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    const cleanups = []

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        // Entrance animation on scroll (GPU-composited transform + opacity)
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

        // Infinite Seamless Horizontal Marquee Loop for Tech Stack
        const marqueeTrack = marqueeRef.current
        const marqueeContainer = marqueeTrack?.parentElement
        if (marqueeTrack && marqueeContainer) {
          const loop = gsap.to(marqueeTrack, {
            xPercent: -50,
            repeat: -1,
            duration: 24,
            ease: 'none',
            force3D: true,
          })

          const handleEnter = () => gsap.to(loop, { timeScale: 0.15, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
          const handleLeave = () => gsap.to(loop, { timeScale: 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })

          marqueeContainer.addEventListener('mouseenter', handleEnter)
          marqueeContainer.addEventListener('mouseleave', handleLeave)
          cleanups.push(() => {
            marqueeContainer.removeEventListener('mouseenter', handleEnter)
            marqueeContainer.removeEventListener('mouseleave', handleLeave)
          })
        }
      }

      // Interactive 3D tilt on portrait card with zero-allocation quickTo
      const portrait = cardRef.current
      if (portrait && hasFinePointer && !prefersReducedMotion) {
        gsap.set(portrait, { transformPerspective: 700, force3D: true })
        const quickRotY = gsap.quickTo(portrait, 'rotationY', { duration: 0.35, ease: 'power3.out' })
        const quickRotX = gsap.quickTo(portrait, 'rotationX', { duration: 0.35, ease: 'power3.out' })

        const handleMouseMove = (e) => {
          const rect = portrait.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width - 0.5
          const y = (e.clientY - rect.top) / rect.height - 0.5

          quickRotY(x * 18)
          quickRotX(-y * 18)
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
    <section id="about" ref={sectionRef} className="container-xl py-10 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="slide-frame flex flex-col md:flex-row relative z-10 cyber-grid-bg w-full max-w-full overflow-hidden">
        
        {/* Left Rotated Vertical Spine Bar */}
        <div className="vertical-spine-bar hidden md:flex bg-[#050608]/90 border-r border-white/10 px-5 py-12 items-center justify-center backdrop-blur-sm shrink-0">
          <span className="vertical-spine-text font-wide text-sm font-bold text-neutral-300 tracking-[0.4em]">
            ABOUT ME
          </span>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden bg-[#050608] border-b border-white/10 px-5 py-4 font-wide text-sm tracking-widest text-neutral-300 uppercase flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span>// ABOUT ME</span>
          </div>
          <span className="text-xs text-accent-cyan font-mono font-semibold">[ 01. PROFILE ]</span>
        </div>

        {/* Main Content Area */}
        <div className="p-6 sm:p-8 lg:p-10 flex-1 min-w-0 w-full max-w-full flex flex-col justify-between gap-8 overflow-hidden">
          
          {/* Top Section: Header & Live Tech HUD */}
          <div className="space-y-6 w-full min-w-0">
            
            {/* Header & Terminal Card */}
            <div className="grid lg:grid-cols-12 gap-6 items-start w-full min-w-0">
              
              {/* Left Bio Info */}
              <div className="lg:col-span-7 space-y-4 about-reveal min-w-0">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>SYSTEM STATUS: READY FOR WORK & CONTRACTS</span>
                </div>

                <h2 className="font-wide text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight leading-tight">
                  ENGINEERING <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-accent-cyan">
                    HIGH-IMPACT WEB APPS
                  </span>
                </h2>

                <p className="font-display text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
                  {PROFILE.bio}
                </p>

                {/* Quick Spec Pills */}
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-neutral-200 flex items-center gap-1.5">
                    📍 {PROFILE.location}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-accent-cyan flex items-center gap-1.5 font-semibold">
                    ⚡ Fast 60FPS UI & GSAP
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-300 flex items-center gap-1.5">
                    ⚙️ Clean Architecture
                  </span>
                </div>
              </div>

              {/* Right: Live Interactive Terminal Spec Window */}
              <div className="lg:col-span-5 about-reveal min-w-0 w-full">
                <div className="rounded-xl border border-white/15 bg-[#0A0C14]/95 backdrop-blur-md overflow-hidden shadow-2xl w-full">
                  {/* Terminal Header */}
                  <div className="px-4 py-2.5 bg-[#06080E] border-b border-white/10 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      <span className="text-neutral-400 pl-1.5 text-[11px]">developer.config.ts</span>
                    </div>
                    <span className="text-accent-cyan font-semibold text-[10px]">[ TS: READY ]</span>
                  </div>

                  {/* Terminal Body */}
                  <div className="p-4 font-mono text-xs text-neutral-300 space-y-1.5 overflow-x-auto leading-relaxed">
                    <div>
                      <span className="text-purple-400">const</span>{' '}
                      <span className="text-accent-cyan">developer</span> = &#123;
                    </div>
                    <div className="pl-3">
                      <span className="text-neutral-400">name:</span> <span className="text-emerald-400">&apos;Deepak Singh&apos;</span>,
                    </div>
                    <div className="pl-3">
                      <span className="text-neutral-400">role:</span> <span className="text-emerald-400">&apos;Frontend Developer&apos;</span>,
                    </div>
                    <div className="pl-3">
                      <span className="text-neutral-400">stack:</span> [<span className="text-amber-300">&apos;React&apos;</span>, <span className="text-amber-300">&apos;Tailwind&apos;</span>, <span className="text-amber-300">&apos;GSAP&apos;</span>],
                    </div>
                    <div className="pl-3">
                      <span className="text-neutral-400">status:</span> <span className="text-emerald-400">&apos;Available for contracts&apos;</span>
                    </div>
                    <div>&#125;</div>
                    <div className="pt-1 text-accent-cyan flex items-center gap-1.5 text-[11px]">
                      <span className="animate-pulse">▶</span>
                      <span>npm run build: 0 errors [Ready]</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* 4 Interactive HUD Metric Stat Boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 about-reveal w-full min-w-0">
              {STATS.map((st) => {
                const Icon = st.icon
                return (
                  <div
                    key={st.label}
                    className="p-4 rounded-xl border border-white/10 bg-[#0E111B]/80 backdrop-blur-sm hover:border-accent-cyan/50 hover:bg-[#131724] hover:-translate-y-0.5 transition-[transform,border-color,background-color] duration-300 ease-out shadow-md group min-w-0"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`font-wide text-xl sm:text-2xl font-black ${st.color}`}>
                        {st.value}
                      </span>
                      <Icon className={`text-lg ${st.color} group-hover:scale-110 transition-transform duration-300 ease-out`} />
                    </div>
                    <p className="font-mono text-xs text-neutral-300 uppercase tracking-wide truncate">
                      {st.label}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Horizontal Looping Tech Stack Carousel */}
            <div className="about-reveal space-y-2.5 pt-1 w-full min-w-0 max-w-full overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-wide text-xs sm:text-sm uppercase tracking-wider text-white font-bold">
                    TECH STACK
                  </span>
                  <span className="font-mono text-xs text-accent-cyan font-bold">
                    // LIVE LOOP
                  </span>
                </div>
                <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
                  [ HOVER TO PAUSE ]
                </span>
              </div>

              <div className="overflow-hidden relative py-2 rounded-xl border border-white/10 bg-[#0A0C14] [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] cursor-grab w-full max-w-full">
                <div
                  ref={marqueeRef}
                  className="flex gap-3 w-max py-1 will-change-transform"
                >
                  {/* Duplicate array for endless seamless looping */}
                  {[...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={`${item.name}-${idx}`}
                        className="rounded-xl border border-white/10 bg-[#121522] px-4 py-2.5 font-mono text-xs font-semibold text-white flex items-center gap-3 hover:border-accent-cyan hover:bg-[#1A1E30] transition-[border-color,background-color] duration-300 ease-out shrink-0 shadow-lg group"
                      >
                        <Icon className={`text-lg ${item.color} group-hover:scale-110 transition-transform duration-300 ease-out`} />
                        <div>
                          <p className="tracking-wide text-white">{item.name}</p>
                          <p className="text-[9px] text-neutral-400 font-mono">{item.tag}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: 3D Tilt Developer Portrait & Social Actions */}
          <div className="about-reveal border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-5 font-mono text-xs sm:text-sm text-neutral-300 w-full min-w-0">
            {/* Left: 3D Tilt Card */}
            <div className="flex items-center gap-3.5 w-full sm:w-auto min-w-0">
              <div
                ref={cardRef}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-white/20 bg-black shrink-0 cursor-pointer shadow-2xl will-change-transform relative group ring-2 ring-accent-cyan/20"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src={profilePhoto}
                  alt={PROFILE.fullName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-[filter] duration-500 ease-out"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
              </div>
              <div className="min-w-0">
                <p className="text-white font-wide text-xs sm:text-sm uppercase tracking-wider font-bold truncate">
                  {PROFILE.fullName}
                </p>
                <p className="text-xs text-accent-cyan font-mono font-medium truncate">
                  {PROFILE.title}
                </p>
              </div>
            </div>

            {/* Right: Verified Direct Links */}
            <div className="flex items-center gap-5 text-xs sm:text-sm font-bold uppercase tracking-wider w-full sm:w-auto justify-end shrink-0">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-neutral-200 hover:text-white hover:underline transition-colors duration-200"
              >
                <span>GITHUB</span>
                <HiOutlineArrowUpRight className="text-sm" />
              </a>
              <span className="text-neutral-700">|</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-neutral-200 hover:text-white hover:underline transition-colors duration-200"
              >
                <span>LINKEDIN</span>
                <HiOutlineArrowUpRight className="text-sm" />
              </a>
              <span className="text-neutral-700">|</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-1.5 text-accent-cyan hover:text-white transition-colors duration-200"
              >
                <span>EMAIL</span>
                <HiOutlineArrowUpRight className="text-sm" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
