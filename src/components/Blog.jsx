import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BookMarked, ArrowRight, Calendar } from 'lucide-react'

export default function Blog() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const blogPosts = [
    {
      id: 1,
      title: 'Music Recommendation System Using Similarity Algorithms',
      excerpt:
        'Research paper on building intelligent music recommendation systems using similarity-based algorithms for personalized user experiences.',
      date: '2023',
      category: 'Research Paper',
      readTime: 'IRJET',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=300&fit=crop',
      featured: true,
    },
    {
      id: 2,
      title: 'Smart Grid System And Efficient Location Finder For Renewable Power Plant',
      excerpt:
        'Research publication on developing smart grid systems and efficient location finding algorithms for optimal renewable power plant placement.',
      date: '2021',
      category: 'Research Paper',
      readTime: 'Asian Journal',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=300&fit=crop',
      featured: true,
    },
    {
      id: 3,
      title: 'A System to Detect Rancidity in Refrigerator',
      excerpt:
        'Patent-backed research on intelligent spoilage detection system using sensors, cameras, barcode scanning, and AI-powered analysis. Patent No: 202421042200',
      date: 'July 2024',
      category: 'Patent',
      readTime: 'Granted',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=300&fit=crop',
      featured: true,
    },
  ]

  const featured = blogPosts.filter((post) => post.featured)
  const others = blogPosts.filter((post) => !post.featured)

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
              <BookMarked className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Publications & Research</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Research Papers & Patents
            </h2>
          </motion.div>

          {/* Featured Posts */}
          <motion.div
            variants={containerVariants}
            className="space-y-6 mb-12"
          >
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold text-cyan-400"
            >
              Published Work
            </motion.h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featured.map((post) => (
                <motion.div
                  key={post.id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="glass glass-hover rounded-lg overflow-hidden group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-cyan-500 to-purple-500 px-4 py-1 rounded-full text-sm font-semibold text-white">
                      {post.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-3">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 mb-4">{post.excerpt}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-cyan-500/20">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="text-cyan-400"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* All Posts */}
          <motion.div variants={containerVariants} className="space-y-6">
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold text-cyan-400"
            >
              Recent Articles
            </motion.h3>
            <div className="space-y-4">
              {others.map((post) => (
                <motion.div
                  key={post.id}
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="glass glass-hover p-6 rounded-lg group cursor-pointer"
                >
                  <div className="flex gap-6 items-start">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0 group-hover:scale-110 transition-transform"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-lg font-bold text-cyan-400 group-hover:text-purple-400 transition-colors">
                          {post.title}
                        </h3>
                        <span className="text-xs bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full text-cyan-400 font-semibold flex-shrink-0">
                          {post.category}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm mb-3 line-clamp-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* View All Button */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              Read All Articles
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
