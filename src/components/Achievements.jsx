import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Flame, Star, Target } from 'lucide-react'

// Simple counter animation component
const CountUp = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0)
  const countRef = useRef(null)
  const inView = useInView(countRef, { once: true })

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

  return <span ref={countRef}>{count}</span>
}

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const achievements = [
    {
      icon: Trophy,
      title: 'VOIS Star Award 2026',
      subtitle: 'Exceptional Performance Recognition',
      description: 'Recognized for outstanding contributions across Development, DevOps, Testing, Production Support, and Deployments. Trusted as go-to engineer for critical activities.',
      stats: { value: 2026 },
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Star,
      title: 'Indian Patent Granted',
      subtitle: 'Patent No: 202421042200',
      description: 'System to Detect Rancidity in Refrigerator using sensors, cameras, barcode scanning and AI-powered analysis. Issued July 26, 2024',
      stats: { value: 1 },
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Target,
      title: 'SSB Nominated Candidate',
      subtitle: 'Indian Army Officer Selection',
      description: 'Qualified for Indian Army SSB Selection Process. Demonstrated Leadership, Discipline, Communication, and Officer-Like Qualities.',
      stats: { value: 1 },
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Flame,
      title: 'Academic Excellence',
      subtitle: 'Top 1% Performer',
      description: 'B.Tech CGPA: 9.11/10 | Diploma CGPA: 9.59/10 - Consistently outstanding academic performance at MIT-WPU',
      stats: { value: 9.11 },
      color: 'from-cyan-500 to-blue-500',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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
              <Trophy className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Achievements</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Milestones & Recognition
            </h2>
          </motion.div>

          {/* Achievements Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative group overflow-hidden rounded-lg"
                >
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />

                  <div className="glass glass-hover p-8 rounded-lg relative z-10">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                      className={`inline-flex p-4 rounded-lg bg-gradient-to-r ${achievement.color} mb-4`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>

                    {/* Title & Subtitle */}
                    <h3 className="text-xl font-bold text-cyan-400 mb-1">
                      {achievement.title}
                    </h3>
                    <p className="text-purple-400 font-semibold text-sm mb-3">
                      {achievement.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-gray-400 mb-6">{achievement.description}</p>

                    {/* Stats */}
                    <div className="flex items-baseline gap-2">
                      <div className="text-4xl font-bold gradient-text">
                        {inView && (
                          <CountUp
                            end={achievement.stats.value}
                            suffix={achievement.stats.suffix}
                            duration={2}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Badges Section */}
          <motion.div variants={itemVariants} className="mt-12">
            <h3 className="text-2xl font-bold text-cyan-400 mb-6 text-center">
              Badges & Honors
            </h3>
            <div className="glass glass-hover p-8 rounded-lg">
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                {[
                  { emoji: '⭐', label: 'Star Developer' },
                  { emoji: '🚀', label: 'Innovator' },
                  { emoji: '👥', label: 'Team Player' },
                  { emoji: '📚', label: 'Knowledge Sharer' },
                  { emoji: '🎯', label: 'Goal Achiever' },
                  { emoji: '💡', label: 'Problem Solver' },
                ].map((badge, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="text-center group cursor-pointer"
                  >
                    <div className="text-4xl mb-2 transform transition-all group-hover:scale-125">
                      {badge.emoji}
                    </div>
                    <p className="text-xs text-gray-400 group-hover:text-cyan-400 transition-colors">
                      {badge.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
