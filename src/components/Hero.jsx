import React, { Suspense, lazy } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react'

const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero() {
  return (
    <div className="hero-world">
      <div className="hero-ambient" aria-hidden="true" />
      <Suspense fallback={<div className="hero-scene-fallback" aria-hidden="true" />}>
        <HeroScene />
      </Suspense>

      <div className="hero-copy">
        <p className="hero-kicker">
          <span className="status-light" />
          SOFTWARE ENGINEER · PUNE, INDIA
        </p>
        <h1>
          Building what’s
          <br />
          <span>next.</span>
        </h1>
        <p className="hero-name">Aditya Chandsare</p>
        <p className="hero-description">
          Software Development Engineer at VOIS, shaping reliable platforms
          with Java, cloud-native engineering and AI. Curious by design.
          Impact-driven by default.
        </p>

        <div className="hero-actions">
          <a className="hero-primary" href="#projects">
            Explore my work <ArrowUpRight size={17} />
          </a>
          <a className="hero-secondary" href="#contact">
            Let’s talk
          </a>
        </div>

        <div className="hero-socials" aria-label="Social profiles">
          <a
            href="https://github.com/adichandsare"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/aditya-chandsare-82ba061b2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={17} />
          </a>
          <span className="hero-social-caption">Open to meaningful work</span>
        </div>
      </div>

      <div className="hero-scene-label" aria-hidden="true">
        <span>01 / DIGITAL UNIVERSE</span>
        <span>JAVA · DEVOPS · AI</span>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>
    </div>
  )
}
