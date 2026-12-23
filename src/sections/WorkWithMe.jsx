import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiCheck } from 'react-icons/hi2'
import { PROCESS_CHECKLIST, WHAT_I_DELIVER } from '../constants'

gsap.registerPlugin(ScrollTrigger)

export default function WorkWithMe() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from('.process-item', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.process-list',
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const progressRatio = (activeStep + 1) / PROCESS_CHECKLIST.length

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="border-b border-border py-20 sm:py-28 bg-bg-surface"
    >
      <div className="container-xl grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Sticky Column: Capabilities Summary & Checklist */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-soft font-semibold">
              04 // CAPABILITIES &amp; PROCESS
            </p>
            <h2 id="services-heading" className="font-wide text-3xl sm:text-4xl font-bold tracking-tight text-text-primary leading-tight">
              How I Architect <br />
              <span className="text-text-muted">&amp; Ship Code.</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed">
              From schema design and Express middleware to GSAP-animated interfaces tested end-to-end.
            </p>
          </div>

          <ul className="divide-y divide-border border-t border-b border-border">
            {WHAT_I_DELIVER.map((item) => (
              <li key={item} className="py-3.5 flex items-center gap-3 text-sm text-text-primary font-body">
                <HiCheck aria-hidden="true" className="text-accent-soft text-base shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Scrolling Interactive 5-Stage Engineering Pipeline */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-text-muted uppercase tracking-widest">5-Stage Workflow</span>
            <span className="tabular-nums text-accent-soft font-semibold">
              STAGE 0{activeStep + 1} / 0{PROCESS_CHECKLIST.length}
            </span>
          </div>

          <div aria-hidden="true" className="h-[2px] w-full bg-border overflow-hidden">
            <div
              className="h-full origin-left bg-accent transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>

          <div role="group" aria-label="5-stage engineering workflow" className="process-list divide-y divide-border border-t border-b border-border">
            {PROCESS_CHECKLIST.map((item, idx) => {
              const isCurrent = activeStep === idx
              return (
                <button
                  key={item.step}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setActiveStep(idx)}
                  className={`process-item w-full text-left py-6 px-4 -mx-4 rounded-md transition-colors duration-200 cursor-pointer flex flex-col gap-2 ${
                    isCurrent ? 'bg-bg-elevated' : 'hover:bg-bg/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`tabular-nums font-mono text-xs px-2 py-0.5 rounded font-bold ${
                          isCurrent
                            ? 'bg-accent text-bg'
                            : 'bg-bg text-text-secondary border border-border'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="font-wide text-base sm:text-lg font-bold text-text-primary">
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-widest ${
                        isCurrent ? 'text-accent-soft font-semibold' : 'text-text-muted'
                      }`}
                    >
                      {isCurrent ? 'ACTIVE' : 'VIEW'}
                    </span>
                  </div>
                  <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed pl-11">
                    {item.desc}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
