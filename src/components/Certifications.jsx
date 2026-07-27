import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const certifications = [
    {
      id: 1,
      title: 'Leading With GenAI',
      issuer: 'Harvard Business Impact',
      date: '2024',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&h=150&fit=crop',
      badge: '🎓',
    },
    {
      id: 2,
      title: 'DevSecOps Foundations',
      issuer: 'Professional Certification',
      date: '2024',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=150&h=150&fit=crop',
      badge: '🔒',
    },
    {
      id: 3,
      title: 'Google Cloud Fundamentals',
      issuer: 'Google Cloud',
      date: '2024',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1516534775068-bb57ce4b8b11?w=150&h=150&fit=crop',
      badge: '☁️',
    },
    {
      id: 4,
      title: 'AWS Certifications',
      issuer: 'Amazon Web Services',
      date: '2023-2024',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=150&h=150&fit=crop',
      badge: '🏆',
    },
    {
      id: 5,
      title: 'Selenium Continuous Testing',
      issuer: 'Professional Certification',
      date: '2023',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&h=150&fit=crop',
      badge: '🧪',
    },
    {
      id: 6,
      title: 'Agile Foundations',
      issuer: 'Professional Certification',
      date: '2023',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=150&h=150&fit=crop',
      badge: '📋',
    },
    {
      id: 7,
      title: 'ITIL Foundation',
      issuer: 'ITIL Certification',
      date: '2023',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1516534775068-bb57ce4b8b11?w=150&h=150&fit=crop',
      badge: '⚙️',
    },
    {
      id: 8,
      title: 'Power BI Business Intelligence',
      issuer: 'Microsoft',
      date: '2023',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=150&h=150&fit=crop',
      badge: '📊',
    },
    {
      id: 9,
      title: 'Generative AI Certifications',
      issuer: 'Multiple Providers',
      date: '2024',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=150&h=150&fit=crop',
      badge: '🤖',
    },
    {
      id: 10,
      title: 'Jira Fundamentals',
      issuer: 'Atlassian',
      date: '2023',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=150&h=150&fit=crop',
      badge: '📱',
    },
    {
      id: 11,
      title: 'Cloud Computing Fundamentals',
      issuer: 'Professional Certification',
      date: '2023',
      credentialUrl: '#',
      image: 'https://images.unsplash.com/photo-1516534775068-bb57ce4b8b11?w=150&h=150&fit=crop',
      badge: '☁️',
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
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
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
              <Award className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Certifications</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Professional Certifications
            </h2>
          </motion.div>

          {/* Certifications Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                variants={itemVariants}
                className="group relative"
              >
                <motion.div
                  whileHover={{ y: -10 }}
                  className="glass glass-hover p-6 rounded-lg h-full flex flex-col items-center text-center relative overflow-hidden"
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20" />
                  </div>

                  {/* Badge */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="text-6xl mb-4 relative z-10"
                  >
                    {cert.badge}
                  </motion.div>

                  {/* Content */}
                  <div className="relative z-10 flex-1">
                    <h3 className="text-lg font-bold text-cyan-400 mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-purple-400 font-semibold text-sm mb-3">
                      {cert.issuer}
                    </p>
                    <p className="text-gray-500 text-xs mb-4">
                      Issued {cert.date}
                    </p>
                  </div>

                  {/* View Credential Button */}
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={cert.credentialUrl}
                    className="relative z-10 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400 rounded-lg font-semibold hover:border-cyan-500/60 transition-all"
                  >
                    View Credential
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Certification Stats */}
          <motion.div
            variants={itemVariants}
            className="glass glass-hover p-8 rounded-lg mt-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Certifications', value: 6 },
                { label: 'Cloud Platforms', value: 2 },
                { label: 'Active', value: 'All' },
                { label: 'Renewal Rate', value: '100%' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
