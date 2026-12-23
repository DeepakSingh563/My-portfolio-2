import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiOutlineArrowUpRight,
  HiOutlineCheck,
  HiOutlineClipboardDocument,
  HiOutlineExclamationCircle,
} from 'react-icons/hi2'
import { CONTACT_CHANNELS, PROFILE } from '../constants'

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
    if (!trimmed) return 'Please describe your project or message.'
    if (trimmed.length < 10) return 'Please share at least 10 characters so I can respond helpfully.'
  }
  return ''
}

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [copiedLabel, setCopiedLabel] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitAttempted, setSubmitAttempted] = useState(false)

  const sectionRef = useRef(null)
  const errorSummaryRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))

    if (errors[name] || touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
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

    if (Object.values(nextErrors).some(Boolean)) {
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
      setTimeout(() => setStatus('idle'), 4500)
    }, 550)
  }

  const activeErrorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg))

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 bg-bg"
    >
      <div className="container-xl grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Direct Links Ledger */}
        <div className="lg:col-span-5 space-y-8 contact-reveal">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-soft font-semibold">
              05 // CONNECT
            </p>
            <h2 id="contact-heading" className="font-wide text-3xl sm:text-4xl font-bold tracking-tight text-text-primary leading-tight">
              Let&apos;s Talk APIs, <br />
              <span className="text-text-muted">Backend &amp; UI.</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed">
              Always open to discussing backend development, REST APIs, C++ DSA, software architecture, and practical project collaborations.
            </p>
          </div>

          <p className="sr-only" aria-live="polite">
            {copiedLabel ? `${copiedLabel} copied to clipboard` : ''}
          </p>

          <div className="divide-y divide-border border-t border-b border-border">
            {CONTACT_CHANNELS.map((ch) => {
              const isCopied = copiedLabel === ch.label
              return (
                <div
                  key={ch.label}
                  className="py-3.5 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm group"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <span className="block text-[11px] text-text-muted uppercase tracking-widest">
                      {ch.label}
                    </span>
                    <a
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noreferrer' : undefined}
                      style={{ overflowWrap: 'anywhere' }}
                      className="block truncate text-text-primary group-hover:text-accent-soft transition-colors"
                    >
                      {ch.value}
                    </a>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(ch.value, ch.label)}
                      aria-label={isCopied ? `${ch.label} copied` : `Copy ${ch.label}: ${ch.value}`}
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-md border border-border bg-bg-surface text-text-secondary hover:text-text-primary hover:border-text-muted transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <HiOutlineCheck aria-hidden="true" className="text-accent-soft text-base" />
                      ) : (
                        <HiOutlineClipboardDocument aria-hidden="true" className="text-base" />
                      )}
                    </button>
                    <a
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noreferrer' : undefined}
                      aria-label={`Open ${ch.label}`}
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-md border border-border bg-bg-surface text-text-secondary hover:text-text-primary hover:border-text-muted transition-colors"
                    >
                      <HiOutlineArrowUpRight aria-hidden="true" className="text-base" />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="font-mono text-xs text-text-muted italic">
            &ldquo;{PROFILE.quote}&rdquo;
          </p>
        </div>

        {/* Right Column: Sharp Architectural Contact Form */}
        <div className="lg:col-span-7 contact-reveal">
          <div className="rounded-lg border border-border bg-bg-surface p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-4 font-mono text-xs">
              <span className="text-text-primary font-semibold uppercase tracking-widest">Send a Direct Message</span>
              <span className="text-accent-soft">Response &lt; 24h</span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {submitAttempted && activeErrorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="contact-error-summary-title"
                  className="p-4 rounded-md bg-red-950/50 border border-red-400/50 text-red-200 space-y-2 outline-none"
                >
                  <p id="contact-error-summary-title" className="font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 text-red-300">
                    <HiOutlineExclamationCircle aria-hidden="true" className="text-base shrink-0" />
                    <span>Please fix {activeErrorEntries.length} {activeErrorEntries.length === 1 ? 'field' : 'fields'} before sending</span>
                  </p>
                  <ul className="list-disc pl-5 font-body text-xs sm:text-sm space-y-1">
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

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block font-mono text-xs text-text-secondary uppercase tracking-wider mb-2">
                    Your Name <span className="text-accent-soft" aria-hidden="true">*</span>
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
                    placeholder="Alex Morgan"
                    className={`w-full min-h-[48px] rounded-md border bg-bg px-4 py-3 font-body text-base text-text-primary placeholder:text-text-muted outline-none transition-colors ${
                      errors.name
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-border focus:border-accent'
                    }`}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 font-mono text-xs text-red-300 flex items-center gap-1.5">
                      <HiOutlineExclamationCircle aria-hidden="true" className="text-sm shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block font-mono text-xs text-text-secondary uppercase tracking-wider mb-2">
                    Email Address <span className="text-accent-soft" aria-hidden="true">*</span>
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
                    placeholder="alex@company.com"
                    className={`w-full min-h-[48px] rounded-md border bg-bg px-4 py-3 font-body text-base text-text-primary placeholder:text-text-muted outline-none transition-colors ${
                      errors.email
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-border focus:border-accent'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 font-mono text-xs text-red-300 flex items-center gap-1.5">
                      <HiOutlineExclamationCircle aria-hidden="true" className="text-sm shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs text-text-secondary uppercase tracking-wider mb-2">
                  Message or Project Scope <span className="text-accent-soft" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                  placeholder="Share what you're building or would like to discuss..."
                  className={`w-full resize-none rounded-md border bg-bg px-4 py-3.5 font-body text-base text-text-primary placeholder:text-text-muted outline-none transition-colors ${
                    errors.message
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-border focus:border-accent'
                  }`}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1.5 font-mono text-xs text-red-300 flex items-center gap-1.5">
                    <HiOutlineExclamationCircle aria-hidden="true" className="text-sm shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                ) : (
                  <p id="message-hint" className="mt-1.5 font-mono text-xs text-text-muted">
                    Backend APIs, full-stack builds, or GSAP frontend collaborations welcome.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full min-h-[50px] py-3.5 rounded-md bg-accent text-bg font-mono text-sm font-bold uppercase tracking-widest hover:bg-accent-soft active:scale-[0.99] disabled:opacity-60 disabled:cursor-wait transition-[transform,background-color,opacity] duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === 'submitting'
                  ? 'Sending Message...'
                  : status === 'sent'
                    ? 'Message Sent ✓'
                    : 'Send Message'}
                {status === 'idle' && <HiOutlineArrowUpRight aria-hidden="true" className="text-base" />}
              </button>

              <AnimatePresence>
                {status === 'sent' && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 rounded-md bg-amber-950/50 border border-accent/40 text-accent-soft font-mono text-sm text-center font-semibold">
                      Thank you! Your message has been received. I&apos;ll reply soon.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

      </div>
    </section>
  )
}
