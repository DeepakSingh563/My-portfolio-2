import { useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { HiOutlineArrowUpRight, HiOutlineCodeBracket, HiOutlineEye, HiOutlineSparkles } from 'react-icons/hi2'
import { PROJECTS } from '../constants'

const CATEGORIES = [
  { id: 'ALL', label: 'ALL WORKS' },
  { id: 'SAAS', label: 'SAAS & AGENCY' },
  { id: 'WEB APPS', label: 'WEB APPS' },
  { id: 'UTILITIES', label: 'UTILITIES' },
]

const EASE_SMOOTH = [0.22, 1, 0.36, 1]

export default function Projects() {
  const [activeTab, setActiveTab] = useState('ALL')

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeTab === 'ALL') return true
    if (activeTab === 'SAAS') return p.category.includes('SAAS') || p.category.includes('AGENCY')
    if (activeTab === 'WEB APPS') return p.category.includes('WEB') || p.category.includes('FINANCE')
    if (activeTab === 'UTILITIES') return p.category.includes('UTILITY')
    return true
  })

  return (
    <section id="works" className="container-xl py-10 relative">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="slide-frame flex flex-col md:flex-row relative z-10 cyber-grid-bg w-full max-w-full overflow-hidden">
        {/* Left Rotated Vertical Spine Bar */}
        <div className="vertical-spine-bar hidden md:flex bg-[#050608]/90 border-r border-white/10 px-5 py-12 items-center justify-center backdrop-blur-sm shrink-0">
          <span className="vertical-spine-text font-wide text-sm font-bold text-neutral-300 tracking-[0.4em]">
            MY WORKS
          </span>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden bg-[#050608] border-b border-white/10 px-5 py-4 font-wide text-sm tracking-widest text-neutral-300 uppercase flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span>// MY WORKS</span>
          </div>
          <span className="text-xs text-accent-cyan font-mono font-semibold">[ 02. PROJECTS ]</span>
        </div>

        {/* Main Content Area */}
        <div className="p-6 sm:p-8 lg:p-10 flex-1 min-w-0 w-full max-w-full flex flex-col justify-between gap-8 overflow-hidden">
          
          {/* Top Bar: Title & Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_SMOOTH }}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 font-mono text-xs uppercase mb-2">
                <HiOutlineSparkles className="text-accent-cyan text-sm" />
                <span>CURATED RECENT DELIVERABLES</span>
              </div>
              <h2 className="font-wide text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight">
                FEATURED PRODUCTION WORKS
              </h2>
            </div>

            {/* Category Filter Pills with Gliding Active Highlight */}
            <div className="flex flex-wrap gap-2">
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
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded-xl px-4 py-2.5 font-mono text-xs sm:text-sm uppercase tracking-wider transition-colors duration-200 cursor-pointer font-bold flex items-center gap-2 ${
                      isActive
                        ? 'text-black'
                        : 'border border-white/10 bg-[#121522] text-neutral-400 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-tab-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-accent-cyan shadow-[0_0_20px_rgba(0,240,255,0.4)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded font-bold transition-colors duration-200 ${
                        isActive ? 'bg-black text-white' : 'bg-white/10 text-neutral-300'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Project Grid */}
          <LayoutGroup>
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.title}
                    layout="position"
                    initial={{ opacity: 0, y: 22, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_SMOOTH }}
                    className="group relative rounded-2xl overflow-hidden flex flex-col justify-between border border-white/15 bg-[#0C0F1A]/90 hover:border-accent-cyan/80 hover:bg-[#111526] hover:-translate-y-1 transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out shadow-xl hover:shadow-[0_15px_40px_rgba(0,240,255,0.15)] will-change-transform"
                  >
                    <div>
                      {/* Project Thumbnail with Glare & Action Overlay */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-black border-b border-white/10">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                        />
                        
                        {/* Gradient Vignette on Preview */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0F1A] via-transparent to-transparent opacity-80" />

                        {/* Top Badges */}
                        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-white bg-black/85 px-3 py-1 rounded-lg border border-white/20 backdrop-blur-md font-bold shadow-md">
                            {project.category}
                          </span>

                          <span className="font-mono text-[10px] uppercase text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 backdrop-blur-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            LIVE
                          </span>
                        </div>

                        {/* Hover Overlay Button */}
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out flex items-center justify-center gap-3">
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-lg bg-accent-cyan text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg hover:bg-white transition-colors duration-200"
                          >
                            <HiOutlineEye className="text-base" /> Preview
                          </a>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-lg bg-black/80 border border-white/30 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg hover:border-white transition-colors duration-200"
                          >
                            <HiOutlineCodeBracket className="text-base" /> Source
                          </a>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-wide text-lg sm:text-xl font-bold uppercase text-white tracking-wide group-hover:text-accent-cyan transition-colors duration-200">
                            {project.title}
                          </h3>
                          <span className="font-mono text-xs text-neutral-400 font-semibold">
                            // 0{idx + 1}
                          </span>
                        </div>

                        <p className="font-display text-xs sm:text-sm text-neutral-300 leading-relaxed">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-neutral-300 font-medium"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions Footer */}
                    <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between font-mono text-xs sm:text-sm bg-[#080A12]">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-neutral-400 hover:text-white transition-colors duration-200 uppercase inline-flex items-center gap-1.5 font-semibold"
                      >
                        <HiOutlineCodeBracket className="text-base text-neutral-300" /> Source Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent-cyan hover:text-white uppercase font-bold inline-flex items-center gap-1.5 transition-colors duration-200"
                      >
                        Live Demo <HiOutlineArrowUpRight className="text-base" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  )
}
