import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles } from 'lucide-react'

// Simple counter animation component
const CountUp = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) {
      let start = 0
      const increment = end / (duration * 60)
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.ceil(start))
        }
      }, 1000 / 60)
      return () => clearInterval(timer)
    }
  }, [inView, end, duration])

  return <span ref={ref}>{count}</span>
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const stats = [
    { label: 'VOIS Star Award', value: 2026, suffix: '' },
    { label: 'Projects Delivered', value: 25, suffix: '+' },
    { label: 'CGPA (B.Tech)', value: 9.11, suffix: '' },
    { label: 'Patent Granted', value: 1, suffix: '' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">About Me</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Get To Know Me
            </h2>
          </motion.div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Building software is not just my profession—it's my passion.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                From architecting AI-based systems and securing Indian Patent to delivering enterprise-scale applications at Vodafone handling <span className="text-cyan-400 font-semibold">100K+ daily transactions</span>, I enjoy solving complex real-world problems using technology.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Over the years, I've engineered solutions across Full Stack Development, DevOps Engineering, Cloud Technologies, RESTful APIs, Microservices Architecture, Infrastructure as Code (IaC), Automation & Testing, Artificial Intelligence, and Enterprise Telecom Solutions.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I believe in continuous learning, mentoring teams, Agile/Scrum methodologies, and creating impactful solutions that drive measurable business value and operational excellence.
              </p>
              <motion.a
                href="/resume-generator.html"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 inline-block px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Build / Download Resume
              </motion.a>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass glass-hover p-6 rounded-lg text-center"
                >
                  <div className="text-4xl font-bold gradient-text mb-2">
                    {inView && (
                      <CountUp end={stat.value} suffix={stat.suffix} duration={2.5} />
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Skills Highlight */}
          <motion.div variants={itemVariants} className="glass glass-hover p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-cyan-400">
              Core Competencies
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                'Java',
                'Spring Boot',
                'JavaScript',
                'Vue.js',
                'React',
                'MongoDB',
                'Docker',
                'Kubernetes',
                'Jenkins',
                'ArgoCD',
                'AWS',
                'DevOps',
              ].map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-cyan-500/10 border border-cyan-500/30 px-4 py-2 rounded-lg text-center text-cyan-400 font-semibold"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
