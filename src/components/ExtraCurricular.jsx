import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Heart, Music, Dumbbell, BookOpen } from 'lucide-react'

export default function ExtraCurricular() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const activities = [
    {
      icon: BookOpen,
      title: 'Leadership & Volunteering',
      description: 'Held multiple leadership positions including Student Placement Representative, Class Representative, CSI Organizer, Brand Ambassador, Summit Committee Head, and Event Coordinator',
      stats: '7+ Leadership Roles',
      color: 'from-blue-500 to-cyan-500',
      highlights: ['Placement Rep', 'CSI Organizer', 'Summit Head', 'Event Leader'],
    },
    {
      icon: Dumbbell,
      title: 'Fitness & Defence Aspirations',
      description: 'SSB Nominated candidate with passion for swimming and fitness. Strong interest in Indian Defence Forces and maintaining peak physical condition',
      stats: 'SSB Qualified',
      color: 'from-green-500 to-emerald-500',
      highlights: ['Swimming', 'Fitness', 'Defence Forces', 'Discipline'],
    },
    {
      icon: Heart,
      title: 'Technology & Innovation',
      description: 'Passionate about Artificial Intelligence, DevOps Engineering, Software Architecture, and Technology Blogging. Continuous learner exploring latest tech trends',
      stats: 'AI & DevOps Focus',
      color: 'from-purple-500 to-pink-500',
      highlights: ['AI/ML', 'DevOps', 'Architecture', 'Tech Blogging'],
    },
    {
      icon: Music,
      title: 'Trading & Financial Markets',
      description: 'Active interest in Stock Market and Forex Trading. Applying analytical and problem-solving skills to understand financial markets and investment strategies',
      stats: 'Market Enthusiast',
      color: 'from-yellow-500 to-orange-500',
      highlights: ['Stock Market', 'Forex', 'Trading', 'Analysis'],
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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
              <Heart className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Beyond Work</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Leadership & Interests
            </h2>
          </motion.div>

          {/* Activities Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {activities.map((activity, index) => {
              const Icon = activity.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative group overflow-hidden rounded-lg"
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className={`absolute inset-0 bg-gradient-to-r ${activity.color} opacity-10`}
                    />
                  </div>

                  <div className="glass glass-hover p-8 rounded-lg relative z-10 h-full">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ y: -5, scale: 1.1 }}
                      className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${activity.color} mb-4`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-cyan-400 mb-3">
                      {activity.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 mb-4 leading-relaxed">
                      {activity.description}
                    </p>

                    {/* Stats */}
                    <p className={`text-sm font-semibold bg-gradient-to-r ${activity.color} bg-clip-text text-transparent mb-4`}>
                      {activity.stats}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {activity.highlights.map((highlight, i) => (
                        <motion.span
                          key={i}
                          whileHover={{ scale: 1.05 }}
                          className="bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full text-xs text-cyan-400 font-semibold"
                        >
                          {highlight}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Social Involvement */}
          <motion.div
            variants={itemVariants}
            className="glass glass-hover p-8 rounded-lg mt-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-cyan-400">
              Community Involvement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-purple-400 mb-4">
                  Mentoring & Teaching
                </h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1">→</span>
                    <span>Mentor at local coding bootcamp, helping 30+ students</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1">→</span>
                    <span>Speak at tech conferences on React and modern web dev</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1">→</span>
                    <span>Conduct workshops for JavaScript best practices</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-purple-400 mb-4">
                  Personal Projects
                </h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1">→</span>
                    <span>Started "Code for Good" initiative in the community</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1">→</span>
                    <span>Created educational resources for aspiring developers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1">→</span>
                    <span>Contribute to diversity in tech initiatives</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
