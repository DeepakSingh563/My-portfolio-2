import { motion } from 'framer-motion'
import { Reveal, RevealGroup, revealItem } from '../animations/Reveal'
import { PROFILE, STATS } from '../constants'

export default function About() {
  return (
    <section id="about" className="section-pad bg-bg-secondary/40">
      <div className="container-xl">
        <div className="grid lg:grid-cols-[0.4fr_0.6fr] gap-12 lg:gap-20">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">About</p>
            <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-text-primary">
              The story so far.
            </h2>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="text-lg sm:text-xl leading-relaxed text-text-secondary max-w-2xl">
                {PROFILE.bio}
              </p>
            </Reveal>

            <RevealGroup
              className="mt-16 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10 border-t border-border pt-10"
              stagger={0.12}
            >
              {STATS.map((stat) => (
                <motion.div key={stat.label} variants={revealItem}>
                  <p className="font-display text-4xl sm:text-5xl text-accent">{stat.value}</p>
                  <p className="mt-2 text-sm text-text-secondary">{stat.label}</p>
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
