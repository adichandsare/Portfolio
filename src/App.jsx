import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import ExtraCurricular from './components/ExtraCurricular'
import Blog from './components/Blog'
import Social from './components/Social'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import FloatingShapes from './components/FloatingShapes'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 5500) // 5.5 seconds to ensure full loading sequence completes
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <div className="relative">
      <CustomCursor />
      <ScrollProgress />
      <FloatingShapes />
      <Navbar />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="education">
          <Education />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="certifications">
          <Certifications />
        </section>
        <section id="achievements">
          <Achievements />
        </section>
        <section id="extra-curricular">
          <ExtraCurricular />
        </section>
        <section id="blog">
          <Blog />
        </section>
        <section id="social">
          <Social />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
