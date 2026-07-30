import { useState, useCallback } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AmbientBackground from './components/AmbientBackground'
import Hero from './sections/Hero'
import Hero1 from './sections/Hero1'
import About from './sections/About'
import Skills from './sections/Skills'
import Skills1 from './sections/Skills1'
import Projects from './sections/Projects'
import ContentCreator from './sections/ContentCreator'
import LearningJourney from './sections/LearningJourney'
import Contact from './sections/Contact'
import About1 from './sections/About1'

export default function App() {
  const [loading, setLoading] = useState(true)

  const handleComplete = useCallback(() => setLoading(false), [])

  return (
    <>
      <Preloader onComplete={handleComplete} />
      <div className="grain-overlay" />

      {!loading && (
        <div className="relative">
          <AmbientBackground />
          <Navbar />
          <main>
            <Hero  />

           
            <About1 />
            
            <Skills1 />
            <Projects />
            <ContentCreator />
            <LearningJourney />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}
