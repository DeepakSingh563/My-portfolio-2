import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import {
  SiCplusplus,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJsonwebtokens,
  SiPostman,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiGreensock,
  SiGit,
  SiGithub,
  SiLinux,
  SiNpm,
  SiVercel,
  SiDocker,
  SiRedis,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { CONCEPTS, LEARNING_NEXT, TECH_GROUPS } from '../constants'

gsap.registerPlugin(ScrollTrigger)

const ICON_MAP = {
  'C++': { Icon: SiCplusplus, color: 'text-[#60A5FA]' },
  JavaScript: { Icon: SiJavascript, color: 'text-[#FBBF24]' },
  'Node.js': { Icon: SiNodedotjs, color: 'text-[#4ADE80]' },
  'Express.js': { Icon: SiExpress, color: 'text-text-primary' },
  MongoDB: { Icon: SiMongodb, color: 'text-[#4ADE80]' },
  JWT: { Icon: SiJsonwebtokens, color: 'text-[#C084FC]' },
  Postman: { Icon: SiPostman, color: 'text-[#FB923C]' },
  React: { Icon: SiReact, color: 'text-[#38BDF8]' },
  HTML5: { Icon: SiHtml5, color: 'text-[#F97316]' },
  CSS3: { Icon: SiCss, color: 'text-[#60A5FA]' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: 'text-[#38BDF8]' },
  GSAP: { Icon: SiGreensock, color: 'text-[#A3E635]' },
  Git: { Icon: SiGit, color: 'text-[#F97316]' },
  GitHub: { Icon: SiGithub, color: 'text-text-primary' },
  'VS Code': { Icon: VscVscode, color: 'text-[#38BDF8]' },
  Linux: { Icon: SiLinux, color: 'text-[#FBBF24]' },
  npm: { Icon: SiNpm, color: 'text-[#F87171]' },
  Vercel: { Icon: SiVercel, color: 'text-text-primary' },
  Docker: { Icon: SiDocker, color: 'text-[#38BDF8]' },
  Redis: { Icon: SiRedis, color: 'text-[#F87171]' },
  TypeScript: { Icon: SiTypescript, color: 'text-[#60A5FA]' },
  Vite: { Icon: SiVite, color: 'text-[#A78BFA]' },
}

export default function TechStack() {
  const [selectedGroup, setSelectedGroup] = useState('all')
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from('.stack-item', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.03,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.stack-grid',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('.learning-row', {
        x: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.learning-list',
          start: 'top 86%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const visibleGroups =
    selectedGroup === 'all' ? TECH_GROUPS : TECH_GROUPS.filter((g) => g.id === selectedGroup)

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="border-b border-border py-20 sm:py-28 bg-bg-surface"
    >
      <div className="container-xl grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Sticky Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-soft font-semibold">
              02 // FAVORITE TECH &amp; CONCEPTS
            </p>
            <h2 id="stack-heading" className="font-wide text-3xl sm:text-4xl font-bold tracking-tight text-text-primary leading-tight">
              Tools, Languages <br />
              <span className="text-text-muted">&amp; Architecture.</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed">
              The languages, backend frameworks, GSAP motion libraries, and engineering concepts I build with daily.
            </p>
          </div>

          {/* Filter Tabs */}
          <div role="group" aria-label="Filter tech stack by group" className="flex flex-wrap gap-2">
            {[{ id: 'all', label: 'ALL (18)' }, ...TECH_GROUPS.map((g) => ({ id: g.id, label: g.label.toUpperCase() }))].map((tab) => {
              const isActive = selectedGroup === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedGroup(tab.id)}
                  className={`relative min-h-[38px] px-3.5 py-1.5 rounded-md font-mono text-xs tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-accent text-bg font-bold'
                      : 'border border-border bg-bg text-text-secondary hover:border-text-muted hover:text-text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Core Engineering Concepts */}
          <div className="pt-4 border-t border-border space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Concepts I Work With
            </p>
            <div className="flex flex-wrap gap-2">
              {CONCEPTS.map((concept) => (
                <span
                  key={concept}
                  className="px-2.5 py-1 rounded border border-border bg-bg font-mono text-xs text-text-secondary"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Scrolling Tech Matrix + Learning Next */}
        <div className="lg:col-span-8 space-y-12">
          <div className="stack-grid space-y-10">
            {visibleGroups.map((group) => (
              <div key={group.id} className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary font-semibold">
                    {group.label}
                  </h3>
                  <span className="font-mono text-xs text-text-muted tabular-nums">
                    {group.items.length} tools
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {group.items.map((name) => {
                    const entry = ICON_MAP[name]
                    const Icon = entry?.Icon
                    return (
                      <motion.div
                        key={name}
                        layout
                        className="stack-item p-3.5 rounded-md border border-border bg-bg/90 hover:border-accent/70 hover:bg-bg-elevated transition-colors duration-200 flex items-center gap-3 group"
                      >
                        {Icon && (
                          <Icon
                            aria-hidden="true"
                            className={`text-xl shrink-0 ${entry.color} group-hover:scale-110 transition-transform duration-200`}
                          />
                        )}
                        <span className="font-mono text-xs sm:text-sm text-text-primary font-medium truncate">
                          {name}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Learning Next */}
          <div className="learning-list pt-6 border-t border-border space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-soft font-semibold">
                Learning Next // Roadmap
              </h3>
              <span className="font-mono text-xs text-text-muted">2026 Focus</span>
            </div>

            <div className="divide-y divide-border border-t border-b border-border">
              {LEARNING_NEXT.map((item) => {
                const entry = ICON_MAP[item.name]
                const Icon = entry?.Icon
                return (
                  <div
                    key={item.name}
                    className="learning-row py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                  >
                    <div className="flex items-center gap-3">
                      {Icon && <Icon aria-hidden="true" className={`text-lg ${entry.color}`} />}
                      <span className="font-wide text-sm font-semibold text-text-primary">{item.name}</span>
                    </div>
                    <span className="font-body text-sm text-text-secondary">{item.focus}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
