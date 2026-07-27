import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, ArrowRight } from 'lucide-react'

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const experiences = [
    {
      role: 'Senior Executive',
      company: 'VOIS (Vodafone Intelligent Solutions)',
      period: 'January 2026 - Present',
      location: 'Pune, Maharashtra, India',
      description: 'Architected and delivered enterprise-grade telecom applications serving Vodafone\'s global infrastructure using Java, Spring Boot, RESTful APIs, MongoDB, Vue.js, and React, handling 100K+ daily transactions. Engineered and optimized 20+ CI/CD pipelines using Jenkins, GitLab CI, ArgoCD, reducing deployment time by 45% and achieving 99.8% uptime. Implemented Infrastructure as Code (IaC) and container orchestration using Docker, Kubernetes, and DevSecOps practices for scalable microservices architecture. Led cross-functional Agile/Scrum teams across 3 time zones and mentored 3 junior developers.',
      highlights: ['Java', 'Spring Boot', 'RESTful APIs', 'MongoDB', 'Vue.js', 'React', 'Docker', 'Kubernetes', 'Jenkins', 'ArgoCD', 'GitLab CI/CD', 'AWS', 'Infrastructure as Code', 'Microservices'],
      metrics: ['100K+ daily transactions', '20+ CI/CD pipelines', '45% faster deployments', '99.8% uptime', '3 time zones', '3 developers mentored'],
    },
    {
      role: 'Graduate Engineering Trainee',
      company: 'VOIS (Vodafone Intelligent Solutions)',
      period: 'December 2024 - January 2026',
      location: 'Pune, Maharashtra, India',
      description: 'Optimized CI/CD automation pipelines and accelerated enterprise application delivery across development, testing, and DevOps domains using Jenkins, Docker, and Kubernetes. Managed 50+ production deployments, implemented monitoring solutions, and reduced incident response time by 35% through proactive alerting and system optimization. Collaborated with 5+ Agile/Scrum teams across EMEA and APAC regions, ensuring seamless integration and continuous delivery for critical telecom infrastructure.',
      highlights: ['CI/CD Automation', 'Jenkins', 'Docker', 'Kubernetes', 'Monitoring Solutions', 'Agile/Scrum', 'Production Support', 'DevOps'],
      metrics: ['50+ deployments', '35% faster incident response', '5+ Agile teams', 'EMEA & APAC regions'],
    },
    {
      role: 'AI Software Developer Intern',
      company: 'TAS INDIA',
      period: 'July 2023 - December 2023',
      location: 'Pune, Maharashtra, India',
      description: 'Spearheaded Digital Nose AI project, leading cross-functional team of 4 engineers to develop AI-powered rancidity detection system using Bosch BME688 sensors, TensorFlow, and Edge Impulse, achieving 92% detection accuracy. Engineered end-to-end machine learning pipeline with sensor fusion, computer vision, and predictive analytics, resulting in granted Indian Patent (202421042200). Designed RESTful APIs and integrated cloud-based monitoring dashboard using Python, Flask, and AWS for real-time data visualization and alert management.',
      highlights: ['AI/ML', 'TensorFlow', 'Edge Impulse', 'Bosch BME688', 'Python', 'Flask', 'RESTful APIs', 'AWS', 'IoT', 'Computer Vision'],
      metrics: ['4 engineers led', '92% detection accuracy', 'Indian Patent 202421042200', 'Real-time monitoring'],
    },
    {
      role: 'Data Descriptive Analyst Intern',
      company: 'Analytics Project',
      period: 'April 2020 - July 2020',
      location: 'Remote',
      description: 'Gained foundational experience in data analysis, reporting, and analytics. Developed skills in data interpretation and business intelligence during early career phase.',
      highlights: ['Data Analysis', 'Reporting', 'Analytics', 'Business Intelligence'],
      metrics: [],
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
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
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
              <Briefcase className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Experience</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Professional Journey
            </h2>
          </motion.div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-purple-500" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative pl-0 lg:pl-32"
                >
                  {/* Timeline dot */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="hidden lg:block absolute left-0 top-6 w-16 h-16 flex items-center justify-center"
                  >
                    <div className="w-4 h-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full ring-4 ring-slate-900 shadow-lg shadow-cyan-500/50" />
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass glass-hover p-6 lg:p-8 rounded-lg group"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                          <h3 className="text-2xl font-bold text-cyan-400">
                            {exp.role}
                          </h3>
                        </div>
                        <p className="text-purple-400 font-semibold text-lg">
                          {exp.company}
                        </p>
                        {exp.location && (
                          <p className="text-gray-400 text-sm mt-1">{exp.location}</p>
                        )}
                        <p className="text-gray-500 text-sm mt-1">{exp.period}</p>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Metrics */}
                    {exp.metrics && exp.metrics.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                        {exp.metrics.map((metric, i) => (
                          <div key={i} className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 px-3 py-2 rounded-lg text-center">
                            <p className="text-cyan-400 font-bold text-sm">{metric}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Skills/Highlights */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {exp.highlights.map((highlight, i) => (
                        <motion.span
                          key={i}
                          whileHover={{ scale: 1.05 }}
                          className="bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full text-xs text-cyan-400 font-semibold"
                        >
                          {highlight}
                        </motion.span>
                      ))}
                    </div>

                    {/* Arrow indicator */}
                    <motion.div
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-cyan-400 group-hover:text-purple-400 transition-colors"
                    >
                      <span className="text-sm font-semibold">Learn more</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
