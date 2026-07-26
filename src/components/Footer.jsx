import { PROFILE, NAV_LINKS } from '../constants'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-xl py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <a href="#home" className="font-display text-base text-text-primary">
          {PROFILE.name}
          <span className="text-accent">.</span>
        </a>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="link-underline text-xs uppercase tracking-[0.15em] text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-text-secondary">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
