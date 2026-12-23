import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { CONTACT_CHANNELS, PROFILE } from '../constants'
import { handleSpotlightMove } from '../utils/spotlight'
import {
  HiOutlineArrowUpRight,
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiOutlineEnvelope,
  HiOutlineChatBubbleLeftRight,
  HiOutlineMapPin,
  HiOutlineExclamationCircle,
} from 'react-icons/hi2'
import profileImage from '../assets/images/myimg.png'

gsap.registerPlugin(ScrollTrigger)

const EASE_SMOOTH = [0.22, 1, 0.36, 1]
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(name, value) {
  const trimmed = value.trim()
  if (name === 'name') {
    if (!trimmed) return 'Please enter your full name.'
    if (trimmed.length < 2) return 'Name must be at least 2 characters.'
  }
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. alex@company.com).'
  }
  if (name === 'message') {
    if (!trimmed) return 'Please describe your project requirements.'
    if (trimmed.length < 10) return 'Please share at least 10 characters so I can respond helpfully.'
  }
  return ''
}

export default function Contact() {
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'sent'
  const [copiedLabel, setCopiedLabel] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitAttempted, setSubmitAttempted] = useState(false)

  const sectionRef = useRef(null)
  const watermarkRef = useRef(null)
  const glowRef = useRef(null)
  const idCardRef = useRef(null)
  const errorSummaryRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    const cleanups = []

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.to(watermarkRef.current, {
          y: 55,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })

        gsap.to(glowRef.current, {
          y: -55,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })

        gsap.from('.contact-header-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        })

        gsap.from('.contact-card-reveal', {
          y: 28,
          scale: 0.97,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.contact-card-reveal',
            start: 'top 85%',
            once: true,
          },
        })

        gsap.from('.contact-channel-item', {
          x: -20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.contact-channels-list',
            start: 'top 86%',
            once: true,
          },
        })

        gsap.from('.contact-form-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.contact-form-reveal',
            start: 'top 85%',
            once: true,
          },
        })

        gsap.from('.contact-field', {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.contact-form-reveal',
            start: 'top 82%',
            once: true,
          },
        })
      }

      // Hero-matched 3D tilt on the closing monochrome portrait card
      const card = idCardRef.current
      if (card && hasFinePointer && !prefersReducedMotion) {
        gsap.set(card, { transformPerspective: 900, force3D: true })
        const quickRotY = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power3.out' })
        const quickRotX = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power3.out' })

        const handleMouseMove = (e) => {
          const rect = card.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width - 0.5
          const y = (e.clientY - rect.top) / rect.height - 0.5
          quickRotY(x * 12)
          quickRotX(-y * 12)
        }

        const handleMouseLeave = () => {
          quickRotY(0)
          quickRotX(0)
        }

        card.addEventListener('mousemove', handleMouseMove, { passive: true })
        card.addEventListener('mouseleave', handleMouseLeave)
        cleanups.push(() => {
          card.removeEventListener('mousemove', handleMouseMove)
          card.removeEventListener('mouseleave', handleMouseLeave)
        })
      }
    }, sectionRef)

    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert()
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))

    if (errors[name] || touched[name]) {
      const nextError = validateField(name, value)
      setErrors((prev) => ({ ...prev, [name]: nextError }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    if (!value.trim() && !touched[name]) return
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleCopy = (text, label) => {
    navigator.clipboard?.writeText(text)
    setCopiedLabel(label)
    setTimeout(() => setCopiedLabel(null), 2500)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (status === 'submitting') return

    setSubmitAttempted(true)
    const nextErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      message: validateField('message', form.message),
    }

    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true })

    const hasErrors = Object.values(nextErrors).some(Boolean)
    if (hasErrors) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus())
      return
    }

    setStatus('submitting')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setErrors({})
      setTouched({})
      setSubmitAttempted(false)
      setTimeout(() => {
        setStatus('idle')
      }, 4500)
    }, 550)
  }

  const activeErrorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg))

  return (
    <section id="contact" ref={sectionRef} aria-labelledby="contact-heading" className="container-xl py-12 relative">
      {/* Background Ambient Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/3 w-[28rem] h-[28rem] bg-cyan-500/8 rounded-full blur-3xl pointer-events-none will-change-transform"
      />

      <div className="slide-frame flex flex-col md:flex-row relative z-10 w-full max-w-full overflow-hidden">
        {/* Scroll-Scrubbed Editorial Watermark */}
        <span ref={watermarkRef} aria-hidden="true" className="section-watermark will-change-transform">
          04
        </span>

        {/* Left Rotated Vertical Spine Bar */}
        <div aria-hidden="true" className="vertical-spine-bar hidden md:flex bg-[#050608]/90 border-r border-white/10 px-5 py-10 items-center justify-between backdrop-blur-sm shrink-0">
          <span className="font-mono text-xs text-accent-cyan font-bold tracking-widest">04</span>
          <span className="vertical-spine-text font-wide text-sm font-bold text-neutral-300 tracking-[0.4em]">
            CONTACTS
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/70" />
        </div>

        {/* Mobile Header */}
        <div className="md:hidden bg-[#050608] border-b border-white/10 px-5 py-4 font-wide text-sm tracking-widest text-neutral-200 uppercase flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent-cyan" />
            <span>// CONTACTS</span>
          </div>
          <span className="text-xs text-accent-cyan font-mono font-semibold">[ 04. GET IN TOUCH ]</span>
        </div>

        {/* Main Content Area */}
        <div className="p-6 sm:p-8 lg:p-12 flex-1 min-w-0 w-full max-w-full flex flex-col justify-between gap-9 relative z-10 overflow-hidden">
          <div className="contact-header-reveal border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-accent-cyan font-mono text-xs uppercase mb-2.5 font-semibold">
                <HiOutlineChatBubbleLeftRight aria-hidden="true" className="text-sm" />
                <span>COMMUNICATION TERMINAL</span>
              </div>
              <h2 id="contact-heading" className="font-wide text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight">
                LET&apos;S{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-accent-cyan">
                  BUILD TOGETHER
                </span>
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-300">
              // TYPICAL RESPONSE: &lt; 24 HOURS
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Hero-Matched 3D Monochrome Portrait Card & Direct Channels */}
            <div className="lg:col-span-5 space-y-6 min-w-0">
              
              {/* 3D Tilt Monochrome Profile Card */}
              <div
                ref={idCardRef}
                onMouseMove={handleSpotlightMove}
                className="contact-card-reveal spotlight-card hud-corner relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#050608] shadow-2xl group will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src={profileImage}
                  alt={PROFILE.fullName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_30%] grayscale contrast-115 brightness-90 group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#060709] via-[#060709]/35 to-transparent" />
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_35%,rgba(6,7,9,0.75)_95%)]" />
                
                {/* Status Indicator */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/85 border border-white/20 backdrop-blur-md z-10">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[11px] text-emerald-300 font-bold uppercase">ACTIVE ONLINE</span>
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-4 inset-x-4 text-white space-y-1 z-10">
                  <p className="font-wide text-base sm:text-lg font-bold uppercase tracking-wider">{PROFILE.fullName}</p>
                  <p className="font-mono text-xs text-accent-cyan font-medium">{PROFILE.title}</p>
                  <p className="font-mono text-xs text-neutral-200 pt-1 inline-flex items-center gap-1.5">
                    <HiOutlineMapPin aria-hidden="true" className="text-accent-cyan shrink-0" />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>
              </div>

              {/* Screen Reader Copy Feedback */}
              <p className="sr-only" aria-live="polite">
                {copiedLabel ? `${copiedLabel} copied to clipboard` : ''}
              </p>

              {/* Direct Channels List with Cursor Spotlight */}
              <div className="contact-channels-list space-y-3">
                {CONTACT_CHANNELS.map((ch) => {
                  const isCopied = copiedLabel === ch.label
                  return (
                    <div
                      key={ch.label}
                      onMouseMove={handleSpotlightMove}
                      className="contact-channel-item spotlight-card p-3 rounded-xl border border-white/10 bg-[#080A10]/90 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm text-neutral-200 hover:border-accent-cyan/55 transition-colors duration-200 shadow-md group"
                    >
                      <div className="relative z-10 flex items-center gap-3 min-w-0 flex-1">
                        <span className="font-bold text-white uppercase tracking-wider px-2 py-1 rounded bg-white/5 border border-white/12 text-xs shrink-0">
                          {ch.label}
                        </span>
                        <a
                          href={ch.href}
                          target={ch.href.startsWith('http') ? '_blank' : undefined}
                          rel={ch.href.startsWith('http') ? 'noreferrer' : undefined}
                          style={{ overflowWrap: 'anywhere' }}
                          className="truncate text-neutral-200 group-hover:text-accent-cyan transition-colors duration-200 min-w-0"
                        >
                          {ch.value}
                        </a>
                      </div>

                      <div className="relative z-10 flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(ch.value, ch.label)}
                          aria-label={isCopied ? `${ch.label} copied` : `Copy ${ch.label}: ${ch.value}`}
                          className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/15 text-neutral-200 hover:text-white transition-colors duration-200 cursor-pointer active:scale-95"
                        >
                          {isCopied ? (
                            <HiOutlineCheck aria-hidden="true" className="text-emerald-400 text-base" />
                          ) : (
                            <HiOutlineClipboardDocument aria-hidden="true" className="text-base" />
                          )}
                        </button>
                        <a
                          href={ch.href}
                          target={ch.href.startsWith('http') ? '_blank' : undefined}
                          rel={ch.href.startsWith('http') ? 'noreferrer' : undefined}
                          aria-label={`Open ${ch.label} (${ch.value})`}
                          className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/15 text-neutral-200 hover:text-white transition-colors duration-200"
                        >
                          <HiOutlineArrowUpRight aria-hidden="true" className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right Column: Cyber Message Terminal Form */}
            <div className="contact-form-reveal lg:col-span-7 min-w-0">
              <div
                onMouseMove={handleSpotlightMove}
                className="spotlight-card p-6 sm:p-8 rounded-2xl border border-white/12 bg-[#07090F]/95 backdrop-blur-md shadow-2xl space-y-6"
              >
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <h3 className="font-wide text-base sm:text-lg font-bold uppercase text-white tracking-wide flex items-center gap-2">
                    <HiOutlineEnvelope aria-hidden="true" className="text-accent-cyan text-xl shrink-0" />
                    <span>TRANSMIT DIRECT MESSAGE</span>
                  </h3>
                  <span className="font-mono text-xs text-neutral-300 font-semibold">[ DIRECT CHANNEL ]</span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-4">
                  {submitAttempted && activeErrorEntries.length > 0 && (
                    <div
                      ref={errorSummaryRef}
                      role="alert"
                      tabIndex={-1}
                      aria-labelledby="contact-error-summary-title"
                      className="p-4 rounded-xl bg-red-950/50 border border-red-400/50 text-red-200 space-y-2 outline-none"
                    >
                      <p id="contact-error-summary-title" className="font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 text-red-300">
                        <HiOutlineExclamationCircle aria-hidden="true" className="text-base shrink-0" />
                        <span>Please fix {activeErrorEntries.length} {activeErrorEntries.length === 1 ? 'field' : 'fields'} before sending</span>
                      </p>
                      <ul className="list-disc pl-5 font-display text-xs sm:text-sm space-y-1">
                        {activeErrorEntries.map(([field, msg]) => (
                          <li key={field}>
                            <a href={`#${field}`} className="underline hover:text-white">
                              {msg}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="contact-field">
                    <label htmlFor="name" className="block font-mono text-xs text-neutral-200 uppercase tracking-wider mb-2 font-semibold">
                      Your Full Name <span className="text-accent-cyan" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      placeholder="e.g. Alex Morgan"
                      className={`w-full min-h-[48px] rounded-xl border bg-black/75 px-4 py-3 font-display text-base text-white placeholder:text-neutral-400 outline-none transition-[border-color,box-shadow] duration-200 shadow-inner ${
                        errors.name
                          ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                          : 'border-white/15 focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan'
                      }`}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1.5 font-mono text-xs text-red-300 flex items-center gap-1.5">
                        <HiOutlineExclamationCircle aria-hidden="true" className="text-sm shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="email" className="block font-mono text-xs text-neutral-200 uppercase tracking-wider mb-2 font-semibold">
                      Your Email Address <span className="text-accent-cyan" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="e.g. alex@company.com"
                      className={`w-full min-h-[48px] rounded-xl border bg-black/75 px-4 py-3 font-display text-base text-white placeholder:text-neutral-400 outline-none transition-[border-color,box-shadow] duration-200 shadow-inner ${
                        errors.email
                          ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                          : 'border-white/15 focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan'
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 font-mono text-xs text-red-300 flex items-center gap-1.5">
                        <HiOutlineExclamationCircle aria-hidden="true" className="text-sm shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="message" className="block font-mono text-xs text-neutral-200 uppercase tracking-wider mb-2 font-semibold">
                      Project Requirements &amp; Details <span className="text-accent-cyan" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                      placeholder="Briefly describe what you would like to build..."
                      className={`w-full resize-none rounded-xl border bg-black/75 px-4 py-3.5 font-display text-base text-white placeholder:text-neutral-400 outline-none transition-[border-color,box-shadow] duration-200 shadow-inner ${
                        errors.message
                          ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400'
                          : 'border-white/15 focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan'
                      }`}
                    />
                    {errors.message ? (
                      <p id="message-error" className="mt-1.5 font-mono text-xs text-red-300 flex items-center gap-1.5">
                        <HiOutlineExclamationCircle aria-hidden="true" className="text-sm shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    ) : (
                      <p id="message-hint" className="mt-1.5 font-mono text-xs text-neutral-400">
                        Include timeline, scope, or links to references if available.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="contact-field w-full min-h-[52px] py-4 rounded-xl bg-white text-black font-mono text-sm sm:text-base font-black uppercase tracking-widest hover:bg-accent-cyan active:scale-[0.99] disabled:opacity-60 disabled:cursor-wait transition-[transform,background-color,box-shadow,opacity] duration-200 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_0_25px_rgba(255,255,255,0.16)] hover:shadow-[0_0_32px_rgba(0,240,255,0.35)]"
                  >
                    {status === 'submitting'
                      ? 'TRANSMITTING MESSAGE...'
                      : status === 'sent'
                        ? 'TRANSMISSION SENT SUCCESSFULLY ✓'
                        : 'TRANSMIT MESSAGE NOW'}
                    {status === 'idle' && <HiOutlineArrowUpRight aria-hidden="true" className="text-lg font-bold" />}
                  </button>

                  <AnimatePresence>
                    {status === 'sent' && (
                      <motion.div
                        role="status"
                        aria-live="polite"
                        initial={{ opacity: 0, y: -8, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-mono text-sm text-center font-bold">
                          Thank you! Transmission received. I will respond to your email shortly.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
