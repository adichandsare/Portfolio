import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ]

  const social = [
    { icon: Linkedin, url: 'https://www.linkedin.com/in/aditya-chandsare-82ba061b2', label: 'LinkedIn' },
    { icon: Github, url: 'https://github.com/adichandsare', label: 'GitHub' },
    { icon: Twitter, url: 'https://twitter.com/adichandsare', label: 'Twitter' },
    { icon: Mail, url: 'mailto:apchandsare@gmail.com', label: 'Email' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <footer ref={ref} className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Top Section */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {/* Brand */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-bold gradient-text">Aditya Chandsare</h3>
              <p className="text-gray-400 leading-relaxed">
                Software Development Engineer at VOIS (Vodafone Group) | DevOps Engineer | Full Stack Developer | Patent Holder | SSB Nominated
              </p>
              <p className="text-sm text-gray-500">
                © 2024 Aditya Chandsare. All rights reserved. Made with{' '}
                <Heart className="w-4 h-4 inline fill-red-500 text-red-500" /> and React
              </p>
            </motion.div>

            {/* Navigation Links */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h4 className="text-lg font-semibold text-cyan-400">Quick Links</h4>
              <nav className="flex flex-col gap-3">
                {links.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-cyan-400 transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h4 className="text-lg font-semibold text-cyan-400">Connect</h4>
              <div className="flex gap-4">
                {social.map((s) => {
                  const Icon = s.icon
                  return (
                    <motion.a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400 hover:bg-cyan-500/20 transition-all"
                      title={s.label}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={itemVariants}
            className="h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
          />

          {/* Bottom Section */}
          <motion.div
            variants={containerVariants}
            className="flex flex-col sm:flex-row justify-between items-center gap-6"
          >
            {/* Footer Text */}
            <motion.div variants={itemVariants} className="text-center sm:text-left">
              <p className="text-gray-500 text-sm">
                Built with React, Tailwind CSS, and Framer Motion
              </p>
            </motion.div>

            {/* Links */}
            <motion.div
              variants={containerVariants}
              className="flex gap-6 text-sm text-gray-500"
            >
              <motion.a
                variants={itemVariants}
                href="#"
                className="hover:text-cyan-400 transition-colors"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                variants={itemVariants}
                href="#"
                className="hover:text-cyan-400 transition-colors"
              >
                Terms of Service
              </motion.a>
              <motion.a
                variants={itemVariants}
                href="#"
                className="hover:text-cyan-400 transition-colors"
              >
                Sitemap
              </motion.a>
            </motion.div>

            {/* Scroll to Top Button */}
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="p-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-lg text-cyan-400 hover:bg-cyan-500/30 transition-all"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Footer Accent */}
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-center pt-8 border-t border-cyan-500/10"
          >
            <p className="text-xs text-cyan-500/40">
              Building enterprise solutions with modern web technologies | Pune, Maharashtra, India
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
