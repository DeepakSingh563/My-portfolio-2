import { motion, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Reveal } from "../animations/Reveal";
import profileImage from "../assets/images/profile-cartoon.png";

const ABOUT_STATS = [
  {
    number: 15,
    label: "Completed Projects",
    icon: "🚀",
    description: "Websites and applications built with modern technologies.",
  },

  {
    number: 12,
    label: "Technologies Explored",
    icon: "⚡",
    description: "Continuously learning and experimenting with new tools.",
  },
];

function Counter({ value }) {
  const ref = useRef(null);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.8,

      ease: "easeOut",

      onUpdate(latest) {
        if (ref.current) {
          ref.current.textContent = Math.floor(latest) + "+";
        }
      },
    });

    return () => controls.stop();
  }, [value]);

  return <span ref={ref}>0+</span>;
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden section-pad bg-bg-secondary/40"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 40, 0],

            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,

            repeat: Infinity,

            ease: "easeInOut",
          }}
          className="
absolute
-left-40
top-20
h-96
w-96
rounded-full
bg-accent/20
blur-[120px]
"
        />

        <motion.div
          animate={{
            x: [0, -30, 0],

            y: [0, 40, 0],
          }}
          transition={{
            duration: 12,

            repeat: Infinity,

            ease: "easeInOut",
          }}
          className="
absolute
right-0
bottom-0
h-[30rem]
w-[30rem]
rounded-full
bg-accent/10
blur-[150px]
"
        />
      </div>

      <div className="container-xl relative z-10">
        <div
          className="
grid
items-center
gap-14
lg:grid-cols-[0.45fr_0.55fr]
"
        >
          {/* ================= IMAGE ================= */}

          <Reveal>
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
              whileHover={{
                rotateY: -8,

                rotateX: 5,

                scale: 1.03,
              }}
              className="
relative
mx-auto
max-w-sm
perspective-[1200px]
"
            >
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],

                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 15,

                  repeat: Infinity,

                  ease: "linear",
                }}
                className="
absolute
inset-10
rounded-full
bg-accent/30
blur-[80px]
"
              />

              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 5,

                  repeat: Infinity,

                  ease: "easeInOut",
                }}
                className="
relative
overflow-hidden
rounded-[2.5rem]
border
border-border
bg-white/5
backdrop-blur-xl
shadow-2xl
"
              >
                <div
                  className="
absolute
inset-0
opacity-[0.05]
"
                  style={{
                    backgroundImage: `
linear-gradient(
to right,
white 1px,
transparent 1px
),
linear-gradient(
to bottom,
white 1px,
transparent 1px
)
`,

                    backgroundSize: "35px 35px",
                  }}
                />

                <motion.div
                  animate={{
                    x: ["-150%", "150%"],
                  }}
                  transition={{
                    duration: 5,

                    repeat: Infinity,

                    ease: "linear",
                  }}
                  className="
absolute
inset-y-0
w-20
rotate-12
bg-white/20
blur-2xl
"
                />

                <img
                  src={profileImage}
                  alt="Developer illustration"
                  className="
  relative
  z-10
  w-full
  object-contain
  "
                />
                
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 4,

                  repeat: Infinity,
                }}
                className="
absolute
-bottom-5
left-1/2
-translate-x-1/2
rounded-full
border
border-border
bg-bg-primary/80
px-6
py-3
backdrop-blur-xl
shadow-xl
whitespace-nowrap
"
              >
                <p
                  className="
text-sm
text-text-secondary
"
                >
                  Frontend Developer ✦ Creative Builder
                </p>
              </motion.div>
            </motion.div>
          </Reveal>

          {/* ================= CONTENT ================= */}

          <div>
            <Reveal>
              <p
                className="
mb-5
text-sm
uppercase
tracking-[0.25em]
text-accent
"
              >
                About Me
              </p>
            </Reveal>

            <div className="space-y-1">
              <Reveal delay={0.1}>
                <h2
                  className="
font-display
text-5xl
leading-none
text-text-primary
sm:text-6xl
"
                >
                  Building
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <h2
                  className="
font-display
text-5xl
leading-none
text-text-primary
sm:text-6xl
"
                >
                  Beautiful Digital
                </h2>
              </Reveal>

              <Reveal delay={0.3}>
                <h2
                  className="
font-display
text-5xl
leading-none
text-accent
sm:text-6xl
"
                >
                  Experiences.
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.4}>
              <motion.div
                initial={{
                  width: 0,
                }}
                whileInView={{
                  width: 90,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="
mt-8
h-[3px]
rounded-full
bg-accent
"
              />
            </Reveal>

            {/* INTRODUCTION */}

            <div
              className="
mt-10
max-w-xl
space-y-5
"
            >
              <Reveal delay={0.5}>
                <p
                  className="
text-lg
leading-8
text-text-secondary
"
                >
                  I create modern web experiences that combine clean design,
                  smooth interactions, and powerful functionality.
                </p>
              </Reveal>

              <Reveal delay={0.6}>
                <p
                  className="
text-lg
leading-8
text-text-secondary
"
                >
                  My focus is building responsive websites that not only look
                  premium but also deliver real value to users and businesses.
                </p>
              </Reveal>

              <Reveal delay={0.7}>
                <p
                  className="
text-lg
leading-8
text-text-secondary
"
                >
                  Every project is an opportunity to transform ideas into
                  meaningful digital experiences.
                </p>
              </Reveal>

              {/* ================= STATS ================= */}

              <Reveal delay={0.8}>
                <div
                  className="
mt-14
grid
gap-5
sm:grid-cols-2
"
                >
                  {ABOUT_STATS.map((stat) => (
                    <motion.div
                      key={stat.label}
                      whileHover={{
                        y: -8,

                        scale: 1.03,
                      }}
                      transition={{
                        type: "spring",

                        stiffness: 250,
                      }}
                      className="
group
relative
overflow-hidden
rounded-3xl
border
border-border
bg-white/5
p-6
backdrop-blur-xl
"
                    >
                      <div
                        className="
absolute
inset-0
bg-accent/10
opacity-0
transition
duration-500
group-hover:opacity-100
"
                      />

                      <div className="relative z-10">
                        <motion.div
                          whileHover={{
                            scale: 1.2,

                            rotate: 10,
                          }}
                          className="text-3xl"
                        >
                          {stat.icon}
                        </motion.div>

                        <p
                          className="
mt-5
font-display
text-5xl
text-accent
"
                        >
                          <Counter value={stat.number} />
                        </p>

                        <h3
                          className="
mt-2
text-xl
text-text-primary
"
                        >
                          {stat.label}
                        </h3>

                        <p
                          className="
mt-3
text-sm
leading-6
text-text-secondary
"
                        >
                          {stat.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Reveal>

              {/* ================= QUOTE ================= */}

              <Reveal delay={1}>
                <motion.div
                  whileHover={{
                    scale: 1.02,
                  }}
                  className="
mt-12
rounded-3xl
border
border-border
bg-white/5
p-8
backdrop-blur-xl
"
                >
                  <p
                    className="
font-display
text-2xl
leading-relaxed
text-text-primary
sm:text-3xl
"
                  >
                    "Every pixel should have a purpose, and every interaction
                    should feel natural."
                  </p>

                  <p
                    className="
mt-5
text-accent
"
                  >
                    — Frontend Philosophy
                  </p>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
