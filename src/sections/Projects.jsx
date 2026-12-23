import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { HiOutlineArrowUpRight, HiOutlineCodeBracket, HiOutlineEye, HiOutlineSparkles } from 'react-icons/hi2'
import { PROJECTS } from '../constants'
import { useSmoothScroll } from '../context/SmoothScrollContext'
import { handleSpotlightMove } from '../utils/spotlight'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES = [
  { id: 'ALL', label: 'ALL WORKS' },
  { id: 'SAAS', label: 'SAAS & AGENCY' },
  { id: 'WEB APPS', label: 'WEB APPS' },
  { id: 'UTILITIES', label: 'UTILITIES' },
]

const EASE_SMOOTH = [0.22, 1, 0.36, 1]

export default function Projects() {
  const [activeTab, setActiveTab] = useState('ALL')
  const sectionRef = useRef(null)
  const watermarkRef = useRef(null)
  const glowRef = useRef(null)
  const gridRevealRef = useRef(null)
  const { refresh } = useSmoothScroll()

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeTab === 'ALL') return true
    if (activeTab === 'SAAS') return p.category.includes('SAAS') || p.category.includes('AGENCY')
    if (activeTab === 'WEB APPS') return p.category.includes('WEB') || p.category.includes('FINANCE')
    if (activeTab === 'UTILITIES') return p.category.includes('UTILITY')
    return true
  })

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

      gsap.from('.projects-header-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from(gridRevealRef.current, {
        y: 34,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: gridRevealRef.current,
          start: 'top 86%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      refresh()
    }, 360)
    return () => clearTimeout(timer)
  }, [activeTab, refresh])

  return (
    <section id="works" ref={sectionRef} aria-labelledby="works-heading" className="container-xl py-12 relative">
      {/* Background Ambient Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute top-1/3 right-1/4 w-[28rem] h-[28rem] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none will-change-transform"
      />

      <div className="slide-frame flex flex-col md:flex-row relative z-10 w-full max-w-full overflow-hidden">
        {/* Scroll-Scrubbed Editorial Watermark */}
        <span ref={watermarkRef} aria-hidden="true" className="section-watermark will-change-transform">
          02
        </span>

        {/* Left Rotated Vertical Spine Bar */}
        <div aria-hidden="true" className="vertical-spine-bar hidden md:flex bg-[#050608]/90 border-r border-white/10 px-5 py-10 items-center justify-between backdrop-blur-sm shrink-0">
          <span className="font-mono text-xs text-accent-cyan font-bold tracking-widest">02</span>
          <span className="vertical-spine-text font-wide text-sm font-bold text-neutral-300 tracking-[0.4em]">
            MY WORKS
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/70" />
        </div>

        {/* Mobile Header */}
        <div className="md:hidden bg-[#050608] border-b border-white/10 px-5 py-4 font-wide text-sm tracking-widest text-neutral-200 uppercase flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent-cyan" />
            <span>// MY WORKS</span>
          </div>
          <span className="text-xs text-accent-cyan font-mono font-semibold">[ 02. PROJECTS ]</span>
        </div>

        {/* Main Content Area */}
        <div className="p-6 sm:p-8 lg:p-12 flex-1 min-w-0 w-full max-w-full flex flex-col justify-between gap-8 relative z-10 overflow-hidden">
          
          {/* Top Bar: Title & Filter Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-6">
            <div className="projects-header-reveal">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/12 text-neutral-200 font-mono text-xs uppercase mb-2.5">
                <HiOutlineSparkles aria-hidden="true" className="text-accent-cyan text-sm" />
                <span>CURATED PRODUCTION DELIVERABLES</span>
              </div>
              <h2 id="works-heading" className="font-wide text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight">
                SELECTED{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-accent-cyan">
                  WORKS
                </span>
              </h2>
            </div>

            {/* Category Filter Pills with Gliding Active Highlight */}
            <div role="group" aria-label="Filter projects by category" className="projects-header-reveal flex flex-wrap gap-2">
              {CATEGORIES.map((tab) => {
                const count = tab.id === 'ALL'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => {
                      if (tab.id === 'SAAS') return p.category.includes('SAAS') || p.category.includes('AGENCY')
                      if (tab.id === 'WEB APPS') return p.category.includes('WEB') || p.category.includes('FINANCE')
                      if (tab.id === 'UTILITIES') return p.category.includes('UTILITY')
                      return true
                    }).length
                const isActive = activeTab === tab.id

                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative min-h-[44px] rounded-xl px-4 py-2.5 font-mono text-xs sm:text-sm uppercase tracking-wider transition-colors duration-200 cursor-pointer font-bold inline-flex items-center gap-2 ${
                      isActive
                        ? 'text-black'
                        : 'border border-white/12 bg-[#0B0D14] text-neutral-300 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-tab-pill"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-accent-cyan shadow-[0_0_22px_rgba(0,240,255,0.35)]"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                    <span
                      className={`relative z-10 tabular-nums text-[11px] px-1.5 py-0.5 rounded font-bold transition-colors duration-200 ${
                        isActive ? 'bg-black text-white' : 'bg-white/10 text-neutral-200'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} in {activeTab}
          </p>

          {/* Bento Project Grid (Lead project spans 2 cols in ALL view for dynamic hierarchy) */}
          <div ref={gridRevealRef}>
            <LayoutGroup>
              <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, idx) => {
                    const isFeatured = activeTab === 'ALL' && idx === 0
                    return (
                      <motion.article
                        key={project.title}
                        layout="position"
                        initial={{ opacity: 0, y: 22, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_SMOOTH }}
                        onMouseMove={handleSpotlightMove}
                        className={`spotlight-card group relative rounded-2xl overflow-hidden flex flex-col justify-between border border-white/12 bg-[#080A10]/95 hover:border-accent-cyan/65 hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-300 ease-out shadow-xl hover:shadow-[0_18px_45px_rgba(0,240,255,0.12)] will-change-transform ${
                          isFeatured ? 'md:col-span-2 lg:col-span-2 lg:flex-row' : ''
                        }`}
                      >
                        {/* Project Thumbnail — Monochrome to Vivid Color Bloom on Hover */}
                        <div
                          className={`relative overflow-hidden bg-black ${
                            isFeatured
                              ? 'aspect-[16/10] lg:aspect-auto lg:w-[54%] border-b lg:border-b-0 lg:border-r border-white/10 shrink-0'
                              : 'aspect-[16/10] border-b border-white/10'
                          }`}
                        >
                          <img
                            src={project.image}
                            alt={`${project.title} interface preview`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover grayscale contrast-115 brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                          />
                          
                          {/* Gradient Vignette */}
                          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#080A10] via-transparent to-black/30 opacity-85" />

                          {/* Top Badges */}
                          <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between pointer-events-none gap-2 z-10">
                            <span className="font-mono text-[11px] uppercase tracking-wider text-white bg-black/85 px-2.5 py-1 rounded-lg border border-white/20 backdrop-blur-md font-bold shadow-md whitespace-nowrap">
                              {isFeatured ? `FEATURED // ${project.category}` : project.category}
                            </span>

                            <span className="font-mono text-[10px] uppercase text-emerald-300 bg-emerald-950/85 border border-emerald-500/40 px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 backdrop-blur-md font-semibold">
                              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              LIVE
                            </span>
                          </div>

                          {/* Hover / Focus-Within Overlay Actions */}
                          <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 ease-out flex items-center justify-center gap-3 z-10">
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Preview ${project.title} live demo`}
                              className="min-h-[40px] px-4 py-2 rounded-lg bg-accent-cyan text-black font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-lg hover:bg-white transition-colors duration-200"
                            >
                              <HiOutlineEye aria-hidden="true" className="text-base" /> Preview
                            </a>
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`View ${project.title} source code`}
                              className="min-h-[40px] px-4 py-2 rounded-lg bg-black/85 border border-white/30 text-white font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-lg hover:border-white transition-colors duration-200"
                            >
                              <HiOutlineCodeBracket aria-hidden="true" className="text-base" /> Source
                            </a>
                          </div>
                        </div>

                        {/* Content + Footer */}
                        <div className="relative z-10 flex flex-col justify-between flex-1 min-w-0">
                          <div className="p-6 space-y-3.5">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className={`font-wide font-bold uppercase text-white tracking-wide group-hover:text-accent-cyan transition-colors duration-200 ${
                                isFeatured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                              }`}>
                                {project.title}
                              </h3>
                              <span aria-hidden="true" className="tabular-nums font-mono text-xs text-neutral-300 font-semibold shrink-0">
                                // 0{idx + 1}
                              </span>
                            </div>

                            <p className="font-display text-sm text-neutral-200 leading-relaxed">
                              {project.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs font-mono text-neutral-200 font-medium whitespace-nowrap"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Actions Footer */}
                          <div className="px-6 py-3.5 border-t border-white/10 flex items-center justify-between font-mono text-xs sm:text-sm bg-[#06080D]">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="min-h-[40px] text-neutral-300 hover:text-white transition-colors duration-200 uppercase inline-flex items-center gap-1.5 font-semibold"
                            >
                              <HiOutlineCodeBracket aria-hidden="true" className="text-base text-neutral-300" /> Source Code
                            </a>
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="min-h-[40px] text-accent-cyan hover:text-white uppercase font-bold inline-flex items-center gap-1.5 transition-colors duration-200"
                            >
                              Live Demo <HiOutlineArrowUpRight aria-hidden="true" className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                            </a>
                          </div>
                        </div>
                      </motion.article>
                    )
                  })}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
