# Deepak — Portfolio

A premium, editorial-style portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Getting started

This project's dependencies were **not** installed in the sandbox that generated it (no network
access there), so the first thing to do locally is install them.

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What's inside

- `src/App.jsx` — page composition, preloader gating
- `src/components/` — Preloader, Navbar, Footer, AmbientBackground
- `src/sections/` — Hero, About, Skills, Projects, ContentCreator, LearningJourney, Contact
- `src/constants/index.js` — all site copy/content in one place, easy to edit
- `src/animations/Reveal.jsx` — shared scroll-reveal animation wrappers
- `src/hooks/useScrolled.js` — navbar scroll-state hook
- `src/index.css` — design tokens, grain overlay, scrollbar, selection color

## Customizing

- **Content**: edit `src/constants/index.js` (name, bio, stats, skills, projects, socials, timeline).
- **Colors**: edit the CSS variables in `src/index.css` and the matching values in `tailwind.config.js`.
- **Resume**: drop your PDF into `public/resume.pdf` — the Resume buttons already link there.
- **Contact form**: `src/sections/Contact.jsx` currently simulates a submit. To send real emails,
  install `emailjs-com` (`npm install emailjs-com`) and replace `handleSubmit` with an
  `emailjs.send(...)` call using your service ID, template ID, and public key.
- **Fonts**: Satoshi and General Sans are loaded from Fontshare in `index.html`, falling back to
  Inter from Google Fonts.

## Notes

- Animations use Framer Motion only — no GSAP, no Lenis/Locomotive smooth-scroll, no custom cursor.
- Scrolling is native browser scrolling.
- Respects `prefers-reduced-motion`.
