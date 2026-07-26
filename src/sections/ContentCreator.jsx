import { motion } from 'framer-motion'
import { HiOutlineArrowUpRight } from 'react-icons/hi2'
import { FaYoutube, FaInstagram, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { Reveal, RevealGroup, revealItem } from '../animations/Reveal'
import { SOCIALS, CONTENT_CARDS } from '../constants'

const SOCIAL_ICONS = {
  YouTube: FaYoutube,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedin,
  Twitter: FaXTwitter,
}

export default function ContentCreator() {
  return (
    <section id="content" className="section-pad">
      <div className="container-xl">
        <Reveal className="max-w-xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Content Creator</p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-text-primary">
            Sharing the process.
          </h2>
        </Reveal>

        <RevealGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14" stagger={0.08}>
          {SOCIALS.map((social) => {
            const Icon = SOCIAL_ICONS[social.label]
            return (
              <motion.a
                key={social.label}
                href={social.href}
                variants={revealItem}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-card border border-border bg-card p-6 flex flex-col gap-4 hover:border-accent/40 transition-colors duration-300"
              >
                <Icon className="text-2xl text-accent" aria-hidden="true" />
                <div>
                  <p className="text-text-primary font-medium">{social.label}</p>
                  <p className="text-sm text-text-secondary">{social.handle}</p>
                </div>
                <HiOutlineArrowUpRight className="ml-auto text-text-secondary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.a>
            )
          })}
        </RevealGroup>

        <RevealGroup className="grid sm:grid-cols-3 gap-5" stagger={0.1} delay={0.1}>
          {CONTENT_CARDS.map((card) => (
            <motion.div
              key={card.title}
              variants={revealItem}
              className="rounded-card border border-border bg-bg-secondary p-6"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-accent">{card.platform}</p>
              <p className="mt-3 text-lg text-text-primary font-medium leading-snug">
                {card.title}
              </p>
              <p className="mt-2 text-sm text-text-secondary">{card.format}</p>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
