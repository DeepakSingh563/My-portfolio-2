import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  SiReact,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTailwindcss,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import { HiOutlineSparkles, HiOutlineVideoCamera } from 'react-icons/hi2'
import { Reveal } from '../animations/Reveal'
import { SKILLS } from '../constants'

const ICONS = {
  React: SiReact,
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  'Tailwind CSS': SiTailwindcss,
  Git: SiGit,
  GitHub: SiGithub,
  'Prompt Engineering': HiOutlineSparkles,
  'Content Creation': HiOutlineVideoCamera,
}

export default function Skills() {
  const [phase, setPhase] = useState(0)
  const [clicked, setClicked] = useState(false)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { amount: 0.35, once: true })

  // triggers on scroll-into-view, mouse enter, or a click — whichever
  // happens first. setClicked is idempotent so multiple calls are safe.
  const trigger = () => setClicked(true)

  useEffect(() => {
    if (inView) trigger()
  }, [inView])

  useEffect(() => {
    if (!clicked) return

    const t1 = setTimeout(() => setPhase(1), 250)
    const t2 = setTimeout(() => setPhase(2), 1000)
    const t3 = setTimeout(() => setPhase(3), 2200)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [clicked])

  const cards = useMemo(() => {
    const cols = 3
    const rows = Math.ceil(SKILLS.length / cols)

    return SKILLS.map((skill, i) => {
      const col = i % cols
      const row = Math.floor(i / cols)

      const gridX = (col - (cols - 1) / 2) * 300
      const gridY = (row - (rows - 1) / 2) * 320

      const angle = Math.random() * Math.PI * 2
      const scatterX = Math.cos(angle) * (180 + Math.random() * 110)
      const scatterY = Math.sin(angle) * (120 + Math.random() * 90)

      return {
        skill,
        startX: (Math.random() * 2 - 1) * 18,
        startY: (Math.random() * 2 - 1) * 14,
        shuffleX: (Math.random() * 2 - 1) * 40,
        shuffleY: (Math.random() * 2 - 1) * 28,
        gridX,
        gridY,
        scatterX,
        scatterY,
        startRotate: -14 + i * 4,
        shuffleRotate: (Math.random() * 2 - 1) * 10,
        gridRotate: 0,
        floatRotate: (Math.random() * 2 - 1) * 3,
        floatX: (Math.random() * 2 - 1) * 10,
        floatY: (Math.random() * 2 - 1) * 10,
      }
    })
  }, [])

  const getAnimate = (card) => {
    if (phase === 0) {
      return {
        x: card.startX,
        y: card.startY,
        rotate: card.startRotate,
        scale: 0.92,
        opacity: 1,
      }
    }

    if (phase === 1) {
      return {
        x: card.shuffleX,
        y: card.shuffleY,
        rotate: card.shuffleRotate,
        scale: 0.96,
        opacity: 1,
      }
    }

    if (phase === 2) {
      return {
        x: card.gridX,
        y: card.gridY,
        rotate: card.gridRotate,
        scale: 1,
        opacity: 1,
      }
    }

    return {
      x: [card.gridX, card.gridX + card.floatX, card.gridX - card.floatX * 0.6, card.gridX],
      y: [card.gridY, card.gridY - card.floatY, card.gridY + card.floatY * 0.7, card.gridY],
      rotate: [card.gridRotate, card.gridRotate + card.floatRotate, card.gridRotate - card.floatRotate, card.gridRotate],
      scale: [1, 1.015, 0.995, 1],
      opacity: 1,
    }
  }

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-pad overflow-hidden"
      onMouseEnter={trigger}
      onClick={trigger}
    >
      <div className="container-xl">
        <Reveal className="max-w-xl mb-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">
            Skills
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-text-primary">
            Tools I reach for.
          </h2>
        </Reveal>

        <div className="relative min-h-[900px] sm:min-h-[1000px] cursor-pointer">
          {cards.map((card, index) => {
            const Icon = ICONS[card.skill.name]
            const isTopThree = index < 3

            return (
              <motion.div
                key={card.skill.name}
                initial={{
                  x: 0,
                  y: 0,
                  rotate: card.startRotate,
                  scale: 0.92,
                  opacity: 0,
                }}
                animate={getAnimate(card)}
                transition={
                  phase === 3
                    ? {
                        duration: 5,
                        ease: 'easeInOut',
                        repeat: Infinity,
                        repeatType: 'mirror',
                        delay: index * 0.04,
                      }
                    : {
                        type: 'spring',
                        stiffness: 90,
                        damping: 18,
                        mass: 0.85,
                        delay: index * 0.1,
                      }
                }
                whileHover={{
                  scale: 1.06,
                  rotate: 0,
                  y: (phase >= 2 ? card.gridY : 0) - 10,
                  transition: { duration: 0.25 },
                }}
                className="absolute left-1/2 top-1/2 w-[190px] sm:w-[212px] h-[220px] sm:h-[240px] -translate-x-1/2 -translate-y-1/2"
                style={{
                  zIndex: SKILLS.length - index,
                  opacity: isTopThree || phase >= 2 ? 1 : 0,
                }}
              >
                <div
                  className="group relative h-full rounded-[22px] border border-border p-5 sm:p-6 overflow-hidden transition-shadow duration-300"
                  style={{
                    background:
                      'linear-gradient(165deg, rgba(255,255,255,0.05), rgba(255,255,255,0) 40%), #141414',
                    boxShadow: '0 20px 50px -18px rgba(0,0,0,0.7)',
                  }}
                >
                  {/* accent spotlight, brighter on hover */}
                  <div
                    className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full opacity-25 group-hover:opacity-60 blur-2xl transition-opacity duration-300"
                    style={{ background: 'radial-gradient(circle, rgba(224,164,88,0.9), transparent 70%)' }}
                  />
                  {/* border glow ring on hover */}
                  <div className="absolute inset-0 rounded-[22px] border border-transparent group-hover:border-accent/50 transition-colors duration-300" />
                  <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

                  <div className="relative z-10 flex h-full flex-col items-center justify-center text-center gap-3">
                    <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 shadow-[0_0_30px_-6px_rgba(224,164,88,0.6)] transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/50">
                      <Icon className="text-4xl sm:text-5xl text-accent" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-base sm:text-lg text-text-primary font-medium">
                        {card.skill.name}
                      </p>
                      <span className="mt-2 inline-block rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-text-secondary">
                        {card.skill.category}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}