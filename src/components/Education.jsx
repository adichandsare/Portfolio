import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BookOpen, Calendar, MapPin } from 'lucide-react'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const education = [
    {
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      institution: 'MIT World Peace University (MIT-WPU)',
      period: '2021 - 2024',
      location: 'Pune, Maharashtra, India',
      description: 'Graduated with exceptional CGPA of 9.11/10. Focused on Software Development, DevOps, Cloud Technologies, and AI/ML. Actively participated in innovation projects and technical activities.',
      gpa: 'CGPA: 9.11/10',
    },
    {
      degree: 'Diploma in Computer Science Engineering',
      institution: 'MIT World Peace University (MIT-WPU)',
      period: '2018 - 2021',
      location: 'Pune, Maharashtra, India',
      description: 'Completed with outstanding CGPA of 9.59/10. Built strong foundation in computer science fundamentals, programming, and software development principles.',
      gpa: 'CGPA: 9.59/10',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  }

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Education</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              My Academic Journey
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-purple-500" />

            <div className="space-y-12">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex flex-col ${
                    index % 2 === 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'
                  } gap-8 items-stretch`}
                >
                  {/* Timeline dot */}
                  <div className="hidden lg:flex items-center justify-center flex-1">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-4 h-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full ring-4 ring-slate-900 shadow-lg shadow-cyan-500/50"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="glass glass-hover p-8 rounded-lg h-full"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500">
                            <BookOpen className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-cyan-400">
                            {item.degree}
                          </h3>
                          <p className="text-purple-400 font-semibold">
                            {item.institution}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-400 mb-4">{item.description}</p>

                      <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{item.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{item.location}</span>
                        </div>
                        <div className="bg-cyan-500/10 px-3 py-1 rounded text-cyan-400 font-semibold">
                          GPA: {item.gpa}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
