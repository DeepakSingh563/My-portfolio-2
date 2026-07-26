import { motion } from 'framer-motion'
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
import { Reveal, RevealGroup, revealItem } from '../animations/Reveal'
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
  return (
    <section id="skills" className="section-pad">
      <div className="container-xl">
        <Reveal className="max-w-xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Skills</p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-text-primary">
            Tools I reach for.
          </h2>
        </Reveal>

        <RevealGroup
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-5"
          stagger={0.08}
        >
          {SKILLS.map((skill) => {
            const Icon = ICONS[skill.name]
            return (
              <motion.div
                key={skill.name}
                variants={revealItem}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-card border border-border bg-card p-6 sm:p-7 overflow-hidden"
              >
                <div className="absolute inset-0 rounded-card border border-transparent group-hover:border-accent/40 transition-colors duration-300" />
                <Icon className="text-2xl sm:text-3xl text-accent" aria-hidden="true" />
                <p className="mt-5 text-base sm:text-lg text-text-primary font-medium">
                  {skill.name}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-text-secondary">
                  {skill.category}
                </p>
              </motion.div>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
