import { useState } from 'react'
import { motion } from 'framer-motion'
import { WHAT_I_DELIVER, PROCESS_CHECKLIST } from '../constants'
import { HiCheck, HiOutlineCpuChip, HiOutlineRocketLaunch, HiOutlineCubeTransparent } from 'react-icons/hi2'

const EASE_SMOOTH = [0.22, 1, 0.36, 1]

export default function WorkWithMe() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="services" className="container-xl py-10 relative">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="slide-frame flex flex-col md:flex-row relative z-10 cyber-grid-bg w-full max-w-full overflow-hidden">
        {/* Left Rotated Vertical Spine Bar */}
        <div className="vertical-spine-bar hidden md:flex bg-[#050608]/90 border-r border-white/10 px-5 py-12 items-center justify-center backdrop-blur-sm shrink-0">
          <span className="vertical-spine-text font-wide text-sm font-bold text-neutral-300 tracking-[0.4em]">
            SERVICES
          </span>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden bg-[#050608] border-b border-white/10 px-5 py-4 font-wide text-sm tracking-widest text-neutral-300 uppercase flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span>// SERVICES</span>
          </div>
          <span className="text-xs text-accent-cyan font-mono font-semibold">[ 03. CAPABILITIES ]</span>
        </div>

        {/* Main Content Area */}
        <div className="p-6 sm:p-8 lg:p-10 flex-1 min-w-0 w-full max-w-full flex flex-col justify-between gap-8 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_SMOOTH }}
            className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-accent-cyan font-mono text-xs uppercase mb-2 font-semibold">
                <HiOutlineRocketLaunch className="text-sm" />
                <span>RAPID AGILE DELIVERY PIPELINE</span>
              </div>
              <h2 className="font-wide text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight">
                SERVICES & PROCESS ROADMAP
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-400">
              // PRODUCTION STANDARD CODE
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: What I Deliver (Interactive Cards) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-wide text-sm sm:text-base font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <HiOutlineCubeTransparent className="text-accent-cyan text-lg" />
                  WHAT I DELIVER
                </h3>
                <span className="font-mono text-xs text-accent-cyan font-semibold">
                  // VERIFIED OUTPUTS
                </span>
              </div>

              <div className="space-y-3">
                {WHAT_I_DELIVER.map((service, idx) => (
                  <motion.div
                    key={service}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_SMOOTH }}
                    className="p-4 rounded-xl border border-white/10 bg-[#0C0E17]/90 flex items-center gap-4 hover:border-accent-cyan/60 hover:bg-[#121524] hover:translate-x-1 transition-[transform,border-color,background-color] duration-300 ease-out shadow-md group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan flex items-center justify-center shrink-0 text-sm font-bold group-hover:bg-accent-cyan group-hover:text-black transition-colors duration-200">
                      <HiCheck className="text-base" />
                    </div>
                    <div className="flex-1">
                      <span className="font-display text-sm sm:text-base text-neutral-100 font-semibold tracking-wide">
                        {service}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-neutral-500 uppercase">
                      // 0{idx + 1}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: 5-Stage Interactive Cyber Pipeline */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-wide text-sm sm:text-base font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <HiOutlineCpuChip className="text-emerald-400 text-lg" />
                  5-STAGE WORKFLOW
                </h3>
                <span className="font-mono text-xs text-emerald-400 font-semibold">
                  // CLICK STAGE TO FOCUS
                </span>
              </div>

              <div className="space-y-3">
                {PROCESS_CHECKLIST.map((item, idx) => {
                  const isCurrent = activeStep === idx
                  return (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_SMOOTH }}
                      animate={{ scale: isCurrent ? 1.015 : 1 }}
                      onClick={() => setActiveStep(idx)}
                      className={`relative p-5 rounded-xl border transition-[border-color,background-color,box-shadow] duration-300 ease-out cursor-pointer flex flex-col justify-between gap-2.5 shadow-md ${
                        isCurrent
                          ? 'border-emerald-400/80 bg-[#0F171F] shadow-[0_0_25px_rgba(16,185,129,0.15)]'
                          : 'border-white/10 bg-[#0C0E17]/90 hover:border-white/30 hover:bg-[#121524]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className={`font-mono text-xs sm:text-sm font-bold px-3 py-1 rounded-md border transition-colors duration-200 ${
                            isCurrent
                              ? 'bg-emerald-400 text-black border-emerald-400 font-black'
                              : 'text-neutral-400 bg-black border-white/15'
                          }`}>
                            STAGE {item.step}
                          </span>
                          <span className="font-wide text-xs sm:text-sm font-bold uppercase text-white tracking-wider">
                            {item.title}
                          </span>
                        </div>
                        <span className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          isCurrent ? 'bg-emerald-400 shadow-[0_0_10px_#10B981] scale-125' : 'bg-neutral-600'
                        }`} />
                      </div>

                      <p className="font-display text-xs sm:text-sm text-neutral-300 leading-relaxed pl-1">
                        {item.desc}
                      </p>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
