import { MotionConfig } from 'framer-motion'
import { SmoothScrollProvider } from './context/SmoothScrollContext'
import Navbar from './components/Navbar'
import KineticDivider from './components/KineticDivider'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import WorkWithMe from './sections/WorkWithMe'
import Contact from './sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen bg-bg text-text-primary selection:bg-white selection:text-black">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="pt-16 pb-12 outline-none">
            {/* Cover Hero */}
            <Hero />

            {/* Kinetic Hero-Matched Ticker Ribbon */}
            <KineticDivider />

            {/* Section 01: About Me */}
            <About />

            {/* Section 02: My Works */}
            <Projects />

            {/* Section 03: Work With Me */}
            <WorkWithMe />

            {/* Section 04: Contacts */}
            <Contact />
          </main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
