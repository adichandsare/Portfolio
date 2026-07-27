import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap } from 'lucide-react'

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const skillCategories = [
    {
      name: 'Programming',
      icon: '💻',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 92 },
        { name: 'Python', level: 85 },
        { name: 'SQL', level: 88 },
        { name: 'OOP', level: 90 },
      ],
    },
    {
      name: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'Vue.js', level: 90 },
        { name: 'React', level: 88 },
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'Responsive Design', level: 92 },
      ],
    },
    {
      name: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Spring Boot', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 85 },
        { name: 'RESTful APIs', level: 92 },
        { name: 'Microservices', level: 88 },
      ],
    },
    {
      name: 'Database',
      icon: '🗄️',
      skills: [
        { name: 'MongoDB', level: 90 },
        { name: 'MySQL', level: 88 },
        { name: 'SQL', level: 90 },
        { name: 'Database Design', level: 85 },
        { name: 'Query Optimization', level: 82 },
      ],
    },
    {
      name: 'DevOps',
      icon: '🚀',
      skills: [
        { name: 'Docker', level: 92 },
        { name: 'Kubernetes', level: 88 },
        { name: 'Jenkins', level: 90 },
        { name: 'GitLab CI/CD', level: 88 },
        { name: 'ArgoCD', level: 88 },
        { name: 'DevSecOps', level: 85 },
        { name: 'Infrastructure as Code', level: 87 },
      ],
    },
    {
      name: 'Cloud',
      icon: '☁️',
      skills: [
        { name: 'AWS (EC2, S3, Lambda)', level: 85 },
        { name: 'Google Cloud Platform', level: 82 },
        { name: 'Cloud Architecture', level: 83 },
      ],
    },
    {
      name: 'Testing & QA',
      icon: '🧪',
      skills: [
        { name: 'Selenium', level: 88 },
        { name: 'Playwright', level: 85 },
        { name: 'Automation Testing', level: 87 },
        { name: 'Unit Testing', level: 86 },
        { name: 'Integration Testing', level: 85 },
      ],
    },
    {
      name: 'Tools & Methodologies',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 93 },
        { name: 'Jira', level: 88 },
        { name: 'Agile/Scrum', level: 90 },
        { name: 'Power BI', level: 82 },
        { name: 'Version Control', level: 92 },
        { name: 'Monitoring', level: 85 },
      ],
    },
    {
      name: 'AI/ML & Tools',
      icon: '🤖',
      skills: [
        { name: 'Machine Learning', level: 85 },
        { name: 'TensorFlow', level: 80 },
        { name: 'Generative AI', level: 85 },
        { name: 'Power BI', level: 88 },
        { name: 'Jira', level: 90 },
        { name: 'Git', level: 95 },
      ],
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
          className="space-y-16"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">My Skills</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Technical Expertise
            </h2>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                variants={itemVariants}
                className="glass glass-hover p-8 rounded-lg"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{category.icon}</span>
                  <h3 className="text-2xl font-bold text-cyan-400">
                    {category.name}
                  </h3>
                </div>

                {/* Skills with Progress Bars */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      variants={itemVariants}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300 font-semibold">
                          {skill.name}
                        </span>
                        <span className="text-cyan-400 text-sm font-bold">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            duration: 1.5,
                            delay: skillIndex * 0.1,
                            ease: 'easeOut',
                          }}
                          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Category Footer */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="mt-6 pt-6 border-t border-cyan-500/20 text-sm text-cyan-400 cursor-pointer"
                >
                  Master this category →
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Skills Summary */}
          <motion.div
            variants={itemVariants}
            className="glass glass-hover p-8 rounded-lg mt-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-cyan-400">
              Summary & Proficiency
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Languages', count: '12+', icon: '📝' },
                { label: 'Frameworks', count: '15+', icon: '🏗️' },
                { label: 'Tools', count: '25+', icon: '🔧' },
                { label: 'Platforms', count: '8+', icon: '🌐' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-lg"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-gray-400 text-sm mb-1">{item.label}</p>
                  <p className="text-2xl font-bold text-cyan-400">{item.count}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
