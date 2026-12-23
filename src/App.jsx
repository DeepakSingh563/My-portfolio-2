import { MotionConfig } from 'framer-motion'
import { SmoothScrollProvider } from './context/SmoothScrollContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import TechStack from './sections/TechStack'
import Projects from './sections/Projects'
import WorkWithMe from './sections/WorkWithMe'
import Contact from './sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen bg-bg text-text-primary selection:bg-accent selection:text-[#020617]">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="pt-16 outline-none">
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <WorkWithMe />
            <Contact />
          </main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
