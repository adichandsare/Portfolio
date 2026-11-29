import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, ExternalLink, Star, Code2 } from 'lucide-react'

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const [selectedCategory, setSelectedCategory] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'DigiQuotePro',
      description: 'Enterprise Quote Management Platform for telecom quotation systems at Vodafone. Worked on frontend development, backend services, automation, production support, and DevOps activities.',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db17?w=600&h=400&fit=crop',
      technologies: ['Java', 'Spring Boot', 'Vue.js', 'MongoDB', 'Docker', 'Jenkins'],
      category: 'enterprise',
      github: null,
      live: null,
      featured: true,
      stats: { company: 'VOIS (Vodafone)', type: 'Enterprise' },
    },
    {
      id: 2,
      title: 'Digital Nose AI - Rancidity Detection System',
      description: 'Patent-backed intelligent system to detect spoilage inside refrigerators using sensors, cameras, barcode scanning and AI-powered analysis. Patent No: 202421042200 (Issued: July 26, 2024)',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
      technologies: ['AI Studio', 'Edge Impulse', 'Machine Learning', 'Bosch BME688', 'Computer Vision'],
      category: 'ai',
      github: null,
      live: null,
      featured: true,
      stats: { achievement: 'Patent Granted', type: 'Patent #202421042200' },
    },
    {
      id: 3,
      title: 'Deep Fake Classification',
      description: 'AI Research Project developing a CGAN-based Deep Fake Detection System. Advanced deep learning model for identifying and classifying manipulated media content.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
      technologies: ['Deep Learning', 'GAN', 'CGAN', 'Python', 'TensorFlow'],
      category: 'ai',
      github: null,
      live: null,
      featured: true,
      stats: { type: 'Research', category: 'AI/ML' },
    },
    {
      id: 4,
      title: 'GenTalk',
      description: 'Real-time Chat Application with instant messaging, online presence, and chat room features. Built with modern web technologies and real-time communication protocols.',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=400&fit=crop',
      technologies: ['React', 'Node.js', 'Express', 'Socket.IO', 'ChatEngine'],
      category: 'fullstack',
      github: 'https://github.com/adichandsare/GenTalk',
      live: null,
      featured: false,
      stats: { type: 'Full Stack', category: 'Web App' },
    },
    {
      id: 5,
      title: 'Java Wheels',
      description: 'Car Rental Management System with comprehensive vehicle management, booking system, and customer management. Object-oriented design with database integration.',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop',
      technologies: ['Java', 'OOP', 'Database', 'JDBC', 'MySQL'],
      category: 'backend',
      github: 'https://github.com/adichandsare/JavaWheels',
      live: null,
      featured: false,
      stats: { type: 'Backend', category: 'Management System' },
    },
    {
      id: 6,
      title: 'Twitter Analytics Dashboard',
      description: 'Power BI Analytics Platform for comprehensive Twitter data analysis. Improved reporting efficiency by 50% using advanced DAX formulas and Power Query transformations.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      technologies: ['Power BI', 'DAX', 'Power Query', 'Data Modeling'],
      category: 'analytics',
      github: null,
      live: null,
      featured: false,
      stats: { impact: '50% efficiency', type: 'Analytics' },
    },
    {
      id: 7,
      title: 'Heart Disease Prediction',
      description: 'Machine Learning Project for predicting heart disease using classification algorithms. Trained models on medical datasets with feature engineering and model optimization.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
      technologies: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Machine Learning'],
      category: 'ai',
      github: null,
      live: null,
      featured: false,
      stats: { type: 'ML', category: 'Healthcare' },
    },
    {
      id: 8,
      title: 'Milk Distribution Management System',
      description: 'Database-Driven Distribution Platform for managing milk distribution operations. Comprehensive DBMS project with inventory, delivery, and customer management.',
      image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=600&h=400&fit=crop',
      technologies: ['Database', 'SQL', 'DBMS', 'Normalization'],
      category: 'backend',
      github: 'https://github.com/adichandsare/Milk-Distribution-System-DBMS',
      live: null,
      featured: false,
      stats: { type: 'DBMS', category: 'Management' },
    },
  ]

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'enterprise', label: 'Enterprise' },
    { id: 'ai', label: 'AI/ML' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'backend', label: 'Backend' },
    { id: 'analytics', label: 'Analytics' },
  ]

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory)

  const featuredProjects = projects.filter((p) => p.featured)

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
              <Code2 className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">My Work</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Featured Projects
            </h2>
          </motion.div>

          {/* Featured Projects */}
          <motion.div
            variants={containerVariants}
            className="space-y-12 mb-16"
          >
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold text-cyan-400"
            >
              ⭐ Featured
            </motion.h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProjects.slice(0, 2).map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-xl"
                >
                  <div className="glass glass-hover p-6 rounded-lg h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-cyan-400 mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 flex-grow">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs bg-cyan-500/10 border border-cyan-500/30 px-2 py-1 rounded text-cyan-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Stats and Links */}
                    <div className="flex items-center justify-between pt-4 border-t border-cyan-500/20">
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        {project.stats.achievement && (
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span>{project.stats.achievement}</span>
                          </div>
                        )}
                        {project.stats.company && (
                          <div className="text-cyan-400 font-semibold">{project.stats.company}</div>
                        )}
                        {project.stats.impact && (
                          <div className="text-green-400">{project.stats.impact}</div>
                        )}
                        {project.stats.type && (
                          <div className="text-gray-500">{project.stats.type}</div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {project.github && (
                          <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg transition-all"
                          >
                            <Github className="w-5 h-5 text-cyan-400" />
                          </motion.a>
                        )}
                        {project.live && (
                          <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg transition-all"
                          >
                            <ExternalLink className="w-5 h-5 text-purple-400" />
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 justify-center mb-12"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'glass glass-hover text-gray-300 hover:text-cyan-400'
                }`}
              >
                {cat.label}
              </motion.button>
            ))}
          </motion.div>

          {/* All Projects Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <div className="glass glass-hover p-6 rounded-lg h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-40 mb-4 rounded-lg overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-cyan-400 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 flex-grow line-clamp-2">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 2).map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-cyan-500/10 border border-cyan-500/30 px-2 py-1 rounded text-cyan-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 2 && (
                      <span className="text-xs bg-purple-500/10 border border-purple-500/30 px-2 py-1 rounded text-purple-400">
                        +{project.technologies.length - 2}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-2 pt-4 border-t border-cyan-500/20">
                    {project.github ? (
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg text-center text-cyan-400 font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </motion.a>
                    ) : (
                      <div className="flex-1 py-2 bg-gray-500/10 rounded-lg text-center text-gray-500 font-semibold flex items-center justify-center gap-2 cursor-not-allowed">
                        <Github className="w-4 h-4" />
                        Private
                      </div>
                    )}
                    {project.live ? (
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg text-center text-purple-400 font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live
                      </motion.a>
                    ) : (
                      <div className="flex-1 py-2 bg-gray-500/10 rounded-lg text-center text-gray-500 font-semibold flex items-center justify-center gap-2 cursor-not-allowed">
                        <ExternalLink className="w-4 h-4" />
                        N/A
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View All Button */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <motion.a
              href="https://github.com/adichandsare"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              View All Repositories
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
