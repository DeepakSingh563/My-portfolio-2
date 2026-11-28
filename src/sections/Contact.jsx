import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONTACT_CHANNELS, PROFILE } from '../constants'
import { HiOutlineArrowUpRight, HiOutlineClipboardDocument, HiOutlineCheck, HiOutlineEnvelope, HiOutlineChatBubbleLeftRight } from 'react-icons/hi2'
import profileImage from '../assets/images/myimg.png'

const EASE_SMOOTH = [0.22, 1, 0.36, 1]

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [copiedLabel, setCopiedLabel] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text)
    setCopiedLabel(label)
    setTimeout(() => setCopiedLabel(null), 2500)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sent')
    setTimeout(() => {
      setStatus('idle')
      setForm({ name: '', email: '', message: '' })
    }, 4500)
  }

  return (
    <section id="contact" className="container-xl py-10 relative">
      {/* Background Ambient Glow */}
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="slide-frame flex flex-col md:flex-row relative z-10 cyber-grid-bg w-full max-w-full overflow-hidden">
        {/* Left Rotated Vertical Spine Bar */}
        <div className="vertical-spine-bar hidden md:flex bg-[#050608]/90 border-r border-white/10 px-5 py-12 items-center justify-center backdrop-blur-sm shrink-0">
          <span className="vertical-spine-text font-wide text-sm font-bold text-neutral-300 tracking-[0.4em]">
            CONTACTS
          </span>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden bg-[#050608] border-b border-white/10 px-5 py-4 font-wide text-sm tracking-widest text-neutral-300 uppercase flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span>// CONTACTS</span>
          </div>
          <span className="text-xs text-accent-cyan font-mono font-semibold">[ 04. GET IN TOUCH ]</span>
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
                <HiOutlineChatBubbleLeftRight className="text-sm" />
                <span>COMMUNICATION TERMINAL</span>
              </div>
              <h2 className="font-wide text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight">
                LET&apos;S BUILD TOGETHER
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-400">
              // TYPICAL RESPONSE: &lt; 24 HOURS
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Holographic ID Card & Direct Channels */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: EASE_SMOOTH }}
              className="lg:col-span-5 space-y-6"
            >
              
              {/* Profile Card */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 bg-[#0A0C14] shadow-2xl group">
                <img
                  src={profileImage}
                  alt={PROFILE.fullName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_30%] grayscale contrast-115 group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                
                {/* Status Indicator */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/80 border border-white/20 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase">ACTIVE ONLINE</span>
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-4 inset-x-4 text-white space-y-1">
                  <p className="font-wide text-base sm:text-lg font-bold uppercase tracking-wider">{PROFILE.fullName}</p>
                  <p className="font-mono text-xs text-accent-cyan font-medium">{PROFILE.title}</p>
                  <p className="font-mono text-[11px] text-neutral-400 pt-1">📍 {PROFILE.location}</p>
                </div>
              </div>

              {/* Direct Channels List with Quick Copy */}
              <div className="space-y-3">
                {CONTACT_CHANNELS.map((ch) => {
                  const isCopied = copiedLabel === ch.label
                  return (
                    <div
                      key={ch.label}
                      className="p-3.5 rounded-xl border border-white/10 bg-[#0C0E17]/90 flex items-center justify-between font-mono text-xs sm:text-sm text-neutral-300 hover:border-accent-cyan/60 hover:bg-[#121524] transition-[border-color,background-color] duration-200 shadow-md group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-bold text-white uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-xs shrink-0">
                          {ch.label}
                        </span>
                        <a
                          href={ch.href}
                          target="_blank"
                          rel="noreferrer"
                          className="truncate text-neutral-300 group-hover:text-accent-cyan transition-colors duration-200"
                        >
                          {ch.value}
                        </a>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(ch.value, ch.label)}
                          className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors duration-200 cursor-pointer active:scale-95"
                          title="Copy to clipboard"
                        >
                          {isCopied ? <HiOutlineCheck className="text-emerald-400 text-sm" /> : <HiOutlineClipboardDocument className="text-sm" />}
                        </button>
                        <a
                          href={ch.href}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors duration-200"
                          title="Open link"
                        >
                          <HiOutlineArrowUpRight className="text-sm" />
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>

            {/* Right Column: Cyber Message Terminal Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_SMOOTH }}
              className="lg:col-span-7"
            >
              <div className="p-6 sm:p-8 rounded-2xl border border-white/15 bg-[#0C0E17]/90 backdrop-blur-md shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-wide text-base sm:text-lg font-bold uppercase text-white tracking-wide flex items-center gap-2">
                    <HiOutlineEnvelope className="text-accent-cyan text-xl" />
                    TRANSMIT DIRECT MESSAGE
                  </h3>
                  <span className="font-mono text-xs text-neutral-400 font-semibold">[ 256-BIT ENCRYPTED ]</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block font-mono text-xs text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                      Your Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3.5 font-display text-sm sm:text-base text-white placeholder:text-neutral-600 focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-[border-color,box-shadow] duration-200 shadow-inner"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-mono text-xs text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                      Your Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@company.com"
                      className="w-full rounded-xl border border-white/15 bg-black/70 px-4 py-3.5 font-display text-sm sm:text-base text-white placeholder:text-neutral-600 focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-[border-color,box-shadow] duration-200 shadow-inner"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-mono text-xs text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                      Project Requirements & Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Briefly describe what you would like to build..."
                      className="w-full resize-none rounded-xl border border-white/15 bg-black/70 px-4 py-3.5 font-display text-sm sm:text-base text-white placeholder:text-neutral-600 focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-[border-color,box-shadow] duration-200 shadow-inner"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-accent-cyan text-black font-mono text-sm sm:text-base font-black uppercase tracking-widest hover:bg-white active:scale-[0.99] transition-[transform,background-color,box-shadow] duration-200 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_0_25px_rgba(0,240,255,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)]"
                  >
                    {status === 'sent' ? 'TRANSMISSION SENT SUCCESSFULLY ✓' : 'TRANSMIT MESSAGE NOW'}
                    {status !== 'sent' && <HiOutlineArrowUpRight className="text-lg font-bold" />}
                  </button>

                  <AnimatePresence>
                    {status === 'sent' && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-sm text-center font-bold">
                          Thank you! Transmission received. I will respond to your email shortly.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
