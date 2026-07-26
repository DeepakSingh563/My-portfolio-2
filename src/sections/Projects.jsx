import { motion } from "framer-motion";
import { HiOutlineArrowUpRight, HiOutlineCodeBracket } from "react-icons/hi2";
import { Reveal, RevealGroup, revealItem } from "../animations/Reveal";
import { PROJECTS } from "../constants";

export default function Projects() {
  return (
    <section id="projects" className="section-pad bg-bg-secondary/40">
      <div className="container-xl">
        <Reveal className="max-w-xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">
            Projects
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-text-primary">
            Selected work.
          </h2>
        </Reveal>

        <RevealGroup className="grid sm:grid-cols-2 gap-8" stagger={0.12}>
          {PROJECTS.map((project) => (
            <motion.article
              key={project.title}
              variants={revealItem}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-card border border-border bg-card overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <motion.a
                  href={project.demo}
                  className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ rotate: 15 }}
                  aria-label={`Open live demo of ${project.title}`}
                >
                  <HiOutlineArrowUpRight size={20} />
                </motion.a>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-display text-xl text-text-primary">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-5 border-t border-border pt-5">
                  <a
                    href={project.github}
                    className="link-underline inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <HiOutlineCodeBracket /> GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="link-underline inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    Live Demo <HiOutlineArrowUpRight />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
