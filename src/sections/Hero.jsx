import { motion } from "framer-motion";
import { HiArrowRight, HiArrowDown } from "react-icons/hi";
import { PROFILE } from "../constants";
import profileImage from "../assets/images/myprofphoto.jpeg";
const easeOut = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section id="home" className="relative pt-40 pb-24 lg:pt-48 lg:pb-32">
      <div className="container-xl grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOut }}
            className="text-sm tracking-[0.2em] uppercase text-accent mb-6"
          >
            Portfolio — {new Date().getFullYear()}
          </motion.p>

          <h1 className="font-display text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.2rem] text-text-primary">
            <motion.span
              className="block overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
            >
              Hello, I'm
            </motion.span>
            <motion.span
              className="block overflow-hidden text-accent"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: easeOut }}
            >
              {PROFILE.name}.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: easeOut }}
            className="mt-8 max-w-lg text-base sm:text-lg leading-relaxed text-text-secondary"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: easeOut }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-bg transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              View Projects
              <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-text-primary transition-all duration-300 hover:border-accent hover:bg-accent/[0.08]"
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-16 flex flex-wrap gap-x-8 gap-y-2"
          >
            {PROFILE.roles.map((role) => (
              <span
                key={role}
                className="text-xs uppercase tracking-[0.15em] text-text-secondary"
              >
                {role}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: easeOut }}
          className="relative mx-auto w-full max-w-sm"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative aspect-[4/5] rounded-card border border-border bg-card overflow-hidden"
          >
            <img
              src={profileImage}
              alt={PROFILE.name}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />

            {/* editorial corner marks */}
            <span className="absolute top-5 left-5 h-4 w-4 border-t border-l border-accent/60" />
            <span className="absolute top-5 right-5 h-4 w-4 border-t border-r border-accent/60" />
            <span className="absolute bottom-5 left-5 h-4 w-4 border-b border-l border-accent/60" />
            <span className="absolute bottom-5 right-5 h-4 w-4 border-b border-r border-accent/60" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1, ease: easeOut }}
            className="absolute -bottom-6 -left-6 rounded-2xl border border-border bg-bg-secondary px-5 py-4 shadow-lg"
          >
            <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">
              Currently
            </p>
            <p className="mt-1 text-sm text-text-primary">
              Learning &amp; Building
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="hidden lg:flex absolute bottom-0 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-text-secondary"
        aria-label="Scroll to About section"
      >
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <HiArrowDown />
        </motion.span>
      </motion.a>
    </section>
  );
}
