import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { WHAT_I_DELIVER, PROCESS_CHECKLIST } from '../constants'
import { handleSpotlightMove } from '../utils/spotlight'
import { HiCheck, HiOutlineCpuChip, HiOutlineRocketLaunch, HiOutlineCubeTransparent } from 'react-icons/hi2'

gsap.registerPlugin(ScrollTrigger)

export default function WorkWithMe() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef(null)
  const watermarkRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.to(watermarkRef.current, {
        y: 55,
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

      gsap.from('.services-header-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('.deliver-item', {
        x: -26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.deliver-list',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('.workflow-step', {
        x: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.workflow-list',
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const progressRatio = (activeStep + 1) / PROCESS_CHECKLIST.length

  return (
    <section id="services" ref={sectionRef} aria-labelledby="services-heading" className="container-xl py-12 relative">
      {/* Background Ambient Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute top-1/2 left-1/3 w-[28rem] h-[28rem] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none will-change-transform"
      />

      <div className="slide-frame flex flex-col md:flex-row relative z-10 w-full max-w-full overflow-hidden">
        {/* Scroll-Scrubbed Editorial Watermark */}
        <span ref={watermarkRef} aria-hidden="true" className="section-watermark will-change-transform">
          03
        </span>

        {/* Left Rotated Vertical Spine Bar */}
        <div aria-hidden="true" className="vertical-spine-bar hidden md:flex bg-[#050608]/90 border-r border-white/10 px-5 py-10 items-center justify-between backdrop-blur-sm shrink-0">
          <span className="font-mono text-xs text-accent-cyan font-bold tracking-widest">03</span>
          <span className="vertical-spine-text font-wide text-sm font-bold text-neutral-300 tracking-[0.4em]">
            SERVICES
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/70" />
        </div>

        {/* Mobile Header */}
        <div className="md:hidden bg-[#050608] border-b border-white/10 px-5 py-4 font-wide text-sm tracking-widest text-neutral-200 uppercase flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent-cyan" />
            <span>// SERVICES</span>
          </div>
          <span className="text-xs text-accent-cyan font-mono font-semibold">[ 03. CAPABILITIES ]</span>
        </div>

        {/* Main Content Area */}
        <div className="p-6 sm:p-8 lg:p-12 flex-1 min-w-0 w-full max-w-full flex flex-col justify-between gap-9 relative z-10 overflow-hidden">
          <div className="services-header-reveal border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-accent-cyan font-mono text-xs uppercase mb-2.5 font-semibold">
                <HiOutlineRocketLaunch aria-hidden="true" className="text-sm" />
                <span>RAPID AGILE DELIVERY PIPELINE</span>
              </div>
              <h2 id="services-heading" className="font-wide text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight">
                CAPABILITIES &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-accent-cyan">
                  WORKFLOW
                </span>
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-300">
              // PRODUCTION STANDARD CODE
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Editorial Deliverable Rows */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-wide text-sm sm:text-base font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <HiOutlineCubeTransparent aria-hidden="true" className="text-accent-cyan text-lg" />
                  <span>WHAT I DELIVER</span>
                </h3>
                <span className="font-mono text-xs text-accent-cyan font-semibold">
                  // VERIFIED OUTPUTS
                </span>
              </div>

              <ul className="deliver-list divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#07090F]/90 overflow-hidden">
                {WHAT_I_DELIVER.map((service, idx) => (
                  <li
                    key={service}
                    onMouseMove={handleSpotlightMove}
                    className="deliver-item spotlight-card relative p-4 sm:p-5 flex items-center gap-4 hover:bg-white/[0.03] transition-colors duration-200 group"
                  >
                    <div aria-hidden="true" className="relative z-10 w-8 h-8 rounded-lg bg-white/[0.05] border border-white/15 text-accent-cyan flex items-center justify-center shrink-0 text-sm font-bold group-hover:bg-accent-cyan group-hover:text-black group-hover:border-accent-cyan transition-colors duration-200">
                      <HiCheck className="text-base" />
                    </div>
                    <div className="relative z-10 flex-1 min-w-0">
                      <span className="font-display text-sm sm:text-base text-neutral-100 font-semibold tracking-wide group-hover:text-white transition-colors">
                        {service}
                      </span>
                    </div>
                    <span aria-hidden="true" className="relative z-10 tabular-nums font-mono text-xs text-neutral-400 group-hover:text-accent-cyan transition-colors uppercase shrink-0">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: 5-Stage Interactive Animated Pipeline */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-wide text-sm sm:text-base font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <HiOutlineCpuChip aria-hidden="true" className="text-emerald-400 text-lg" />
                  <span>5-STAGE PIPELINE</span>
                </h3>
                <span className="tabular-nums font-mono text-xs text-accent-cyan font-semibold">
                  STAGE 0{activeStep + 1} / 0{PROCESS_CHECKLIST.length}
                </span>
              </div>

              {/* GPU-Scaled Progress Track */}
              <div aria-hidden="true" className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full origin-left bg-gradient-to-r from-accent-cyan to-emerald-400 transition-transform duration-300 ease-out"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>

              <div role="group" aria-label="5-stage development workflow" className="workflow-list relative space-y-3 pl-4 before:content-[''] before:absolute before:left-[5px] before:top-4 before:bottom-4 before:w-[2px] before:bg-white/10">
                {PROCESS_CHECKLIST.map((item, idx) => {
                  const isCurrent = activeStep === idx
                  return (
                    <div key={item.step} className="workflow-step relative">
                      {/* Animated Node Dot on Pipeline Rail */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-4 top-6 w-3 h-3 rounded-full border-2 transition-all duration-300 z-20 ${
                          isCurrent
                            ? 'bg-accent-cyan border-black shadow-[0_0_12px_#00F0FF] scale-125'
                            : 'bg-[#080A0F] border-white/30'
                        }`}
                      />

                      <button
                        type="button"
                        aria-pressed={isCurrent}
                        onClick={() => setActiveStep(idx)}
                        onMouseMove={handleSpotlightMove}
                        className={`spotlight-card w-full text-left relative p-4 sm:p-5 rounded-2xl border transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between gap-2 shadow-md overflow-hidden ${
                          isCurrent
                            ? 'border-accent-cyan/70 bg-[#0B121B] shadow-[0_0_30px_rgba(0,240,255,0.12)] scale-[1.01]'
                            : 'border-white/10 bg-[#080A10]/90 hover:border-white/25 hover:bg-[#0D1018]'
                        }`}
                      >
                        {isCurrent && (
                          <motion.span
                            layoutId="active-workflow-bar"
                            aria-hidden="true"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent-cyan to-emerald-400"
                          />
                        )}

                        <div className="relative z-10 flex items-center justify-between w-full gap-3 pl-1">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className={`tabular-nums font-mono text-xs font-bold px-2.5 py-1 rounded-md border transition-colors duration-200 shrink-0 ${
                              isCurrent
                                ? 'bg-accent-cyan text-black border-accent-cyan font-black'
                                : 'text-neutral-300 bg-black/70 border-white/15'
                            }`}>
                              {item.step}
                            </span>
                            <span className="font-wide text-xs sm:text-sm font-bold uppercase text-white tracking-wider truncate">
                              {item.title}
                            </span>
                          </div>
                          <span className={`font-mono text-[11px] uppercase tracking-wider shrink-0 ${
                            isCurrent ? 'text-accent-cyan font-semibold' : 'text-neutral-400'
                          }`}>
                            {isCurrent ? 'ACTIVE' : 'SELECT'}
                          </span>
                        </div>

                        <p className="relative z-10 font-display text-sm text-neutral-200 leading-relaxed pl-1">
                          {item.desc}
                        </p>
                      </button>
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
