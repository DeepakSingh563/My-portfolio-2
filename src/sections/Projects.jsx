import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { HiOutlineArrowUpRight, HiOutlineCodeBracket } from 'react-icons/hi2'
import { PROJECTS } from '../constants'
import { useSmoothScroll } from '../context/SmoothScrollContext'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES = [
  { id: 'ALL', label: 'All Works' },
  { id: 'SAAS', label: 'SaaS & Agency' },
  { id: 'WEB APPS', label: 'Web Apps' },
  { id: 'UTILITIES', label: 'Utilities' },
]

const EASE_SMOOTH = [0.22, 1, 0.36, 1]

export default function Projects() {
  const [activeTab, setActiveTab] = useState('ALL')
  const sectionRef = useRef(null)
  const gridRef = useRef(null)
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
      gsap.from('.projects-intro', {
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

      gsap.from(gridRef.current, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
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
    <section
      id="works"
      ref={sectionRef}
      aria-labelledby="works-heading"
      className="border-b border-slate-800/80 py-20 sm:py-28 bg-[#020617]"
    >
      <div className="container-xl space-y-12">
        {/* Header & Architectural Underline Filter Bar */}
        <div className="projects-intro flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-800/80 pb-6">
          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-soft font-semibold">
              03 // SELECTED PROJECTS
            </p>
            <h2 id="works-heading" className="font-wide text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Practical Builds &amp; <span className="text-slate-400">Shipped UIs.</span>
            </h2>
          </div>

          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-6">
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
                  className={`relative min-h-[40px] pb-2 font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    isActive ? 'text-accent-soft font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="tabular-nums text-[11px] text-slate-500">({count})</span>
                  {isActive && (
                    <motion.span
                      layoutId="projects-underline"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} in {activeTab}
        </p>

        {/* Unboxed 2-Column Swiss Gallery Grid */}
        <div ref={gridRef}>
          <LayoutGroup>
            <motion.div layout className="grid md:grid-cols-2 gap-x-10 gap-y-14">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.article
                    key={project.title}
                    layout="position"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_SMOOTH }}
                    className="group flex flex-col gap-5"
                  >
                    {/* Sharp Architectural Image Frame */}
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live demo`}
                      className="relative aspect-[16/10] rounded-lg overflow-hidden border border-slate-800 bg-slate-950 block"
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} interface preview`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#020617]/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />
                      <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-[#020617]/85 border border-slate-700/80 font-mono text-[11px] text-slate-200 uppercase tracking-wider">
                        {project.category}
                      </span>
                    </a>

                    {/* Editorial Typographic Details Below */}
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-wide text-xl sm:text-2xl font-bold text-white group-hover:text-accent-soft transition-colors">
                          {project.title}
                        </h3>
                        <span aria-hidden="true" className="tabular-nums font-mono text-xs text-slate-500">
                          0{idx + 1}
                        </span>
                      </div>

                      <p className="font-body text-sm sm:text-base text-slate-300 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-xs text-slate-400"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-5 font-mono text-xs font-semibold">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="min-h-[36px] inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                          >
                            <HiOutlineCodeBracket aria-hidden="true" className="text-sm" />
                            <span>Code</span>
                          </a>
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="min-h-[36px] inline-flex items-center gap-1 text-accent-soft hover:text-white transition-colors"
                          >
                            <span>Live Demo</span>
                            <HiOutlineArrowUpRight aria-hidden="true" className="text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  )
}
