import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { HiArrowRight, HiArrowDown } from "react-icons/hi";
import { HiOutlineDocumentArrowDown } from "react-icons/hi2";
import {
  SiReact,
  SiVite,
  SiTailwindcss,
  SiFramer,
  SiJavascript,
  SiGit,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { PROFILE } from "../constants";
import profileImage from "../assets/images/myprofphoto.jpeg";

/* ------------------------------------------------------------------ */
/*  Static config — kept outside the component so it's never re-built  */
/*  on render and can be tweaked without touching any JSX below.       */
/* ------------------------------------------------------------------ */

const EASE = [0.16, 1, 0.3, 1];
const ROLE_INTERVAL = 2600;

const TECH_STACK = [
  { icon: SiReact, label: "React" },
  { icon: SiVite, label: "Vite" },
  { icon: SiTailwindcss, label: "Tailwind CSS" },
  { icon: SiFramer, label: "Framer Motion" },
  { icon: SiJavascript, label: "JavaScript" },
  { icon: SiGit, label: "Git" },
];

const FLOATING_BADGES = [
  { icon: SiReact, className: "-top-5 -left-6", duration: 5.5, delay: 0 },
  { icon: SiTailwindcss, className: "top-10 -right-7", duration: 6.5, delay: 0.4 },
  { icon: VscVscode, className: "-bottom-6 left-10", duration: 6, delay: 0.8 },
  { icon: SiGit, className: "bottom-16 -right-6", duration: 5, delay: 1.2 },
];

const NOISE_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'>" +
  "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter>" +
  "<rect width='100%' height='100%' filter='url(#n)'/></svg>";
const NOISE_BG = `url("data:image/svg+xml,${encodeURIComponent(NOISE_SVG)}")`;

const PARTICLES = Array.from({ length: 12 }, (_, i) => {
  const seed = (i * 137.5) % 100;
  return {
    id: i,
    left: `${(seed * 7) % 100}%`,
    top: `${(seed * 13) % 100}%`,
    size: 2 + (i % 3),
    duration: 9 + (i % 5) * 2,
    delay: i * 0.35,
  };
});

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const columnVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const revealUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: EASE },
  },
};

const revealWord = {
  hidden: { opacity: 0, y: "100%", scale: 0.94, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: "0%",
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
  },
};

const rolePop = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: EASE } },
  exit: { opacity: 0, y: -12, filter: "blur(4px)", transition: { duration: 0.35, ease: EASE } },
};

/* ------------------------------------------------------------------ */
/*  Small local presentational helpers (kept in-file on purpose —      */
/*  not worth splitting into separate files for a single hero).        */
/* ------------------------------------------------------------------ */

function TechPill({ icon: Icon, label }) {
  return (
    <motion.span
      variants={revealUp}
      whileHover={{ y: -3, scale: 1.04 }}
      className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-bg-secondary/60 px-4 py-2 text-xs text-text-secondary backdrop-blur-md transition-colors duration-300 hover:border-accent/50 hover:text-text-primary hover:shadow-[0_0_20px_-6px] hover:shadow-accent/50"
    >
      <Icon className="text-sm text-accent/80 transition-colors duration-300 group-hover:text-accent" />
      {label}
    </motion.span>
  );
}

function FloatingBadge({ icon: Icon, className, duration, delay, reduceMotion }) {
  return (
    <motion.div
      aria-hidden
      className={`absolute z-20 hidden h-11 w-11 items-center justify-center rounded-2xl border border-border/70 bg-bg-secondary/70 text-accent shadow-lg shadow-black/30 backdrop-blur-md sm:flex ${className}`}
      animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
      style={{ willChange: "transform" }}
    >
      <Icon className="text-lg" />
    </motion.div>
  );
}

function GlassInfoCard({ className, eyebrow, title, dot, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={`absolute z-20 rounded-2xl border border-border/70 bg-bg-secondary/70 px-5 py-4 shadow-xl shadow-black/30 backdrop-blur-xl ${className}`}
    >
      <p className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-text-secondary">
        {dot && (
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
        )}
        {eyebrow}
      </p>
      <p className="mt-1 text-sm font-medium text-text-primary">{title}</p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                                */
/* ------------------------------------------------------------------ */

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  /* ---- ambient mouse glow (section-wide) ---- */
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const glowBackground = useMotionTemplate`radial-gradient(560px circle at ${glowX}px ${glowY}px, currentColor, transparent 70%)`;

  /* ---- profile card tilt / parallax ---- */
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 20, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 20, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setIsFinePointer(mq.matches);
    const listener = (e) => setIsFinePointer(e.matches);
    mq.addEventListener?.("change", listener);
    return () => mq.removeEventListener?.("change", listener);
  }, []);

  useEffect(() => {
    if (!PROFILE.roles || PROFILE.roles.length < 2) return undefined;
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % PROFILE.roles.length);
    }, ROLE_INTERVAL);
    return () => clearInterval(id);
  }, []);

  const handleSectionMouseMove = useCallback(
    (e) => {
      if (reduceMotion || !isFinePointer || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      glowX.set(e.clientX - rect.left);
      glowY.set(e.clientY - rect.top);
    },
    [reduceMotion, isFinePointer, glowX, glowY]
  );

  const handleCardMouseMove = useCallback(
    (e) => {
      if (reduceMotion || !isFinePointer || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rawRotateY.set(px * 14);
      rawRotateX.set(py * -14);
    },
    [reduceMotion, isFinePointer, rawRotateX, rawRotateY]
  );

  const handleCardMouseLeave = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }, [rawRotateX, rawRotateY]);

  const currentRole = useMemo(
    () => PROFILE.roles?.[roleIndex] ?? PROFILE.roles?.[0],
    [roleIndex]
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      className="relative overflow-hidden pt-40 pb-24 lg:pt-48 lg:pb-32"
    >
      {/* ---------------------------------------------------------- */}
      {/* Layered background                                         */}
      {/* ---------------------------------------------------------- */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-bg" aria-hidden>
        {/* animated grid */}
        <motion.div
          className="absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
          animate={reduceMotion ? undefined : { backgroundPosition: ["0px 0px", "64px 64px"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />

        {/* aurora / radial gradients */}
        <motion.div
          className="absolute -top-40 left-[10%] h-[32rem] w-[32rem] rounded-full bg-accent/20 blur-[120px]"
          animate={reduceMotion ? undefined : { x: [0, 40, 0], y: [0, 24, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 right-[5%] h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[130px]"
          animate={reduceMotion ? undefined : { x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* mouse glow */}
        <motion.div
          className="absolute inset-0 text-accent opacity-[0.08] mix-blend-screen"
          style={{ background: glowBackground }}
        />

        {/* floating particles */}
        {!reduceMotion &&
          PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-accent/40"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{ y: [0, -18, 0], opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}

        {/* noise texture */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
          style={{ backgroundImage: NOISE_BG }}
        />
      </div>

      <div className="container-xl grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* ---------------------------------------------------------- */}
        {/* Left column                                                */}
        {/* ---------------------------------------------------------- */}
        <motion.div variants={columnVariants} initial="hidden" animate="show">
          <motion.p
            variants={revealUp}
            className="mb-6 text-sm uppercase tracking-[0.2em] text-accent"
          >
            Portfolio — {new Date().getFullYear()}
          </motion.p>

          <motion.h1
            variants={columnVariants}
            className="font-display text-[15vw] leading-[0.92] text-text-primary sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            <span className="block overflow-hidden">
              <motion.span variants={revealWord} className="inline-block">
                Hello, I&apos;m
              </motion.span>
            </span>
            <span className="block overflow-hidden text-accent">
              <motion.span variants={revealWord} className="inline-block">
                {PROFILE.name}.
              </motion.span>
            </span>
          </motion.h1>

          <motion.div variants={revealUp} className="mt-5 h-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentRole}
                variants={rolePop}
                initial="hidden"
                animate="show"
                exit="exit"
                className="text-lg font-medium tracking-tight text-text-primary/90 sm:text-xl"
              >
                <span className="mr-2 text-accent">/</span>
                {currentRole}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={revealUp}
            className="mt-6 max-w-lg text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div variants={revealUp} className="mt-10 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-bg shadow-lg shadow-accent/30 transition-shadow duration-300 hover:shadow-[0_0_45px_-8px] hover:shadow-accent/70"
            >
              <span className="relative z-10 flex items-center gap-2">
                View Projects
                <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <motion.span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0"
                initial={{ x: "-120%" }}
                whileHover={{ x: "120%" }}
                transition={{ duration: 0.7, ease: EASE }}
              />
            </motion.a>

            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-full border border-border/80 bg-bg-secondary/40 px-7 py-3.5 text-sm font-medium text-text-primary backdrop-blur-md transition-all duration-300 hover:border-accent/60 hover:bg-accent/[0.08] hover:shadow-[0_0_30px_-10px] hover:shadow-accent/50"
            >
              Download Resume
              <HiOutlineDocumentArrowDown className="text-base transition-transform duration-300 group-hover:-translate-y-0.5" />
            </motion.a>
          </motion.div>

          <motion.div variants={revealUp} className="mt-12 flex flex-wrap gap-3">
            {TECH_STACK.map((tech) => (
              <TechPill key={tech.label} icon={tech.icon} label={tech.label} />
            ))}
          </motion.div>

          {PROFILE.socials && (
            <motion.div variants={revealUp} className="mt-8 flex items-center gap-4">
              {PROFILE.socials.github && (
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-text-secondary transition-colors duration-300 hover:text-accent"
                >
                  <FiGithub className="text-lg" />
                </a>
              )}
              {PROFILE.socials.linkedin && (
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-text-secondary transition-colors duration-300 hover:text-accent"
                >
                  <FiLinkedin className="text-lg" />
                </a>
              )}
              {PROFILE.socials.email && (
                <a
                  href={`mailto:${PROFILE.socials.email}`}
                  aria-label="Email"
                  className="text-text-secondary transition-colors duration-300 hover:text-accent"
                >
                  <FiMail className="text-lg" />
                </a>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/* Right column — profile card                                */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
          className="relative mx-auto w-full max-w-sm"
          style={{ perspective: 1200 }}
        >
          {/* glow behind card */}
          <div className="absolute inset-6 -z-10 rounded-card bg-accent/25 blur-[60px]" aria-hidden />

          {/* animated gradient border wrapper */}
          <motion.div
            className="relative rounded-card p-[1.5px]"
            style={{
              backgroundImage:
                "conic-gradient(from var(--angle, 0deg), transparent 0%, currentColor 18%, transparent 36%)",
            }}
            animate={reduceMotion ? undefined : { "--angle": ["0deg", "360deg"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <div className="text-accent">
              <motion.div
                ref={cardRef}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
                className="relative aspect-[4/5] overflow-hidden rounded-card border border-border bg-card text-text-primary"
              >
                <img
                  src={profileImage}
                  alt={PROFILE.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* glass + gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-bg/5 to-transparent" />
                <div
                  className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
                  style={{ backgroundImage: NOISE_BG }}
                />
                {/* reflection sweep */}
                <motion.div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0"
                  initial={{ x: "-140%", y: "-140%" }}
                  animate={reduceMotion ? undefined : { x: "140%", y: "140%" }}
                  transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 4, ease: EASE }}
                />

                {/* corner accents */}
                <span className="absolute top-5 left-5 h-4 w-4 border-t border-l border-accent/60" />
                <span className="absolute top-5 right-5 h-4 w-4 border-t border-r border-accent/60" />
                <span className="absolute bottom-5 left-5 h-4 w-4 border-b border-l border-accent/60" />
                <span className="absolute bottom-5 right-5 h-4 w-4 border-b border-r border-accent/60" />
              </motion.div>
            </div>
          </motion.div>

          {/* floating technology badges */}
          {FLOATING_BADGES.map((badge) => (
            <FloatingBadge
              key={badge.className}
              icon={badge.icon}
              className={badge.className}
              duration={badge.duration}
              delay={badge.delay}
              reduceMotion={reduceMotion}
            />
          ))}

          {/* floating info cards */}
          <GlassInfoCard
            className="-bottom-6 -left-6"
            eyebrow="Available"
            title="Open for freelance work"
            dot
            delay={1}
          />
          <GlassInfoCard
            className="-top-6 -right-4"
            eyebrow="Currently"
            title="Learning & building"
            delay={1.15}
          />
        </motion.div>
      </div>

      {/* ---------------------------------------------------------- */}
      {/* Scroll indicator                                            */}
      {/* ---------------------------------------------------------- */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        aria-label="Scroll to About section"
        className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-text-secondary lg:flex"
      >
        <span className="text-xs uppercase tracking-[0.25em]">Scroll</span>
        <span className="relative flex h-9 w-6 items-start justify-center rounded-full border border-border/80 p-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-accent"
            animate={reduceMotion ? undefined : { y: [0, 14, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <HiArrowDown className="text-sm" />
        </motion.span>
      </motion.a>
    </section>
  );
}