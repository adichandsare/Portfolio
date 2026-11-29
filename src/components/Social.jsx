import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  MessageCircle,
  ExternalLink,
} from 'lucide-react'

export default function Social() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/aditya-chandsare-82ba061b2',
      icon: Linkedin,
      color: 'from-blue-500 to-blue-700',
      stats: 'Software Engineer @ VOIS',
      description: 'Professional network & updates',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/adichandsare',
      icon: Github,
      color: 'from-gray-700 to-gray-900',
      stats: 'Open Source Projects',
      description: 'Code repositories & contributions',
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/adichandsare',
      icon: Twitter,
      color: 'from-blue-400 to-blue-600',
      stats: 'Tech Insights',
      description: 'Technology & innovation updates',
    },
    {
      name: 'Email',
      url: 'mailto:apchandsare@gmail.com',
      icon: Mail,
      color: 'from-red-500 to-red-700',
      stats: 'apchandsare@gmail.com',
      description: 'Direct contact',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  }

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Connect</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-6">
              Let's Stay Connected
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Follow me on social media or reach out directly. I'm always happy to
              discuss projects, ideas, or just chat about tech!
            </p>
          </motion.div>

          {/* Social Cards Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="relative group"
                >
                  {/* Card */}
                  <div className="glass glass-hover p-8 rounded-lg h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
                    {/* Background Glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${social.color}`}
                      />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 space-y-4">
                      {/* Icon */}
                      <motion.div
                        whileHover={{ scale: 1.3, rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                        className={`inline-flex p-4 rounded-full bg-gradient-to-r ${social.color} text-white mx-auto`}
                      >
                        <Icon className="w-8 h-8" />
                      </motion.div>

                      {/* Name */}
                      <h3 className="text-2xl font-bold text-cyan-400">
                        {social.name}
                      </h3>

                      {/* Stats */}
                      <p className={`text-lg font-semibold bg-gradient-to-r ${social.color} bg-clip-text text-transparent`}>
                        {social.stats}
                      </p>

                      {/* Description */}
                      <p className="text-gray-400 text-sm">
                        {social.description}
                      </p>

                      {/* CTA */}
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="inline-flex items-center gap-2 text-cyan-400 font-semibold mt-2"
                      >
                        <span>Connect</span>
                        <ExternalLink className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>
                </motion.a>
              )
            })}
          </motion.div>

          {/* Contact CTA */}
          <motion.div
            variants={itemVariants}
            className="glass glass-hover p-8 lg:p-12 rounded-lg text-center mt-12"
          >
            <h3 className="text-3xl font-bold mb-4 gradient-text">
              Want to work together?
            </h3>
            <p className="text-gray-400 mb-6 text-lg">
              I'm always interested in hearing about new projects and opportunities.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
