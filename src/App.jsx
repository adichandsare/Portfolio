import React, { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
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
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = reducedMotion
      ? null
      : new Lenis({
          duration: 1.15,
          smoothWheel: true,
          wheelMultiplier: 0.85,
          anchors: true,
        })

    const tick = (time) => lenis?.raf(time * 1000)
    if (lenis) {
      window.lenis = lenis
      const updateScroll = () => ScrollTrigger.update()
      lenis.on('scroll', updateScroll)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo(
          '.hero-copy > *',
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            delay: 0.2,
          },
        )

        gsap.utils.toArray('main > section:not(#hero)').forEach((section) => {
          gsap.fromTo(
            section,
            { opacity: 0.45, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 88%',
                once: true,
              },
            },
          )
        })
      }
    })

    return () => {
      context.revert()
      if (lenis) {
        gsap.ticker.remove(tick)
        lenis.destroy()
        delete window.lenis
      }
    }
  }, [])

  return (
    <div className="portfolio-shell">
      <CustomCursor />
      <ScrollProgress />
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
