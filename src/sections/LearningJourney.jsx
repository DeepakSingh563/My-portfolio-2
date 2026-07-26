import { motion } from 'framer-motion'
import { Reveal, RevealGroup, revealItem } from '../animations/Reveal'
import { TIMELINE } from '../constants'

export default function LearningJourney() {
  return (
    <section id="journey" className="section-pad bg-bg-secondary/40">
      <div className="container-xl">
        <Reveal className="max-w-xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Learning Journey</p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-text-primary">
            A path still unfolding.
          </h2>
        </Reveal>

        <RevealGroup className="relative" stagger={0.15}>
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-border" aria-hidden="true" />
          <div className="flex flex-col gap-12">
            {TIMELINE.map((item) => (
              <motion.div key={item.year} variants={revealItem} className="relative pl-10 sm:pl-12">
                <span className="absolute left-0 top-1.5 h-[15px] w-[15px] sm:h-[19px] sm:w-[19px] rounded-full border-2 border-accent bg-bg" />
                <p className="text-xs uppercase tracking-[0.2em] text-accent">{item.year}</p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm sm:text-base leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </RevealGroup>
      </div>
    </section>
  )
}
