import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineMail } from 'react-icons/hi'
import { HiOutlineArrowUpRight } from 'react-icons/hi2'
import { Reveal } from '../animations/Reveal'
import { PROFILE, SOCIALS } from '../constants'

// To enable real email delivery, install emailjs-com and replace handleSubmit
// with an emailjs.send(...) call using your service/template/public keys.
export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sent')
    setTimeout(() => setStatus('idle'), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section-pad">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <Reveal>
              <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Contact</p>
              <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-text-primary max-w-md">
                Let&apos;s build something amazing.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-text-secondary">
                Have a project in mind, or just want to talk about frontend and AI? My inbox is
                always open.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <a
                href={`mailto:${PROFILE.email}`}
                className="link-underline inline-flex items-center gap-2 text-lg text-text-primary"
              >
                <HiOutlineMail className="text-accent" /> {PROFILE.email}
              </a>
            </Reveal>

            <Reveal delay={0.25} className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="link-underline inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  {social.label} <HiOutlineArrowUpRight size={14} />
                </a>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm text-text-secondary mb-2">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border bg-card px-5 py-3.5 text-text-primary placeholder:text-text-secondary/60 outline-none transition-colors duration-300 focus:border-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-text-secondary mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border bg-card px-5 py-3.5 text-text-primary placeholder:text-text-secondary/60 outline-none transition-colors duration-300 focus:border-accent"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-text-secondary mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-border bg-card px-5 py-3.5 text-text-primary placeholder:text-text-secondary/60 outline-none transition-colors duration-300 focus:border-accent"
                  placeholder="Tell me about your project"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-medium text-bg transition-colors"
              >
                {status === 'sent' ? 'Message Sent' : 'Send Message'}
                {status !== 'sent' && <HiOutlineArrowUpRight />}
              </motion.button>

              {status === 'sent' && (
                <p className="text-sm text-accent" role="status">
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
