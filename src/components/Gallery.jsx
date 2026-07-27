import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Image as ImageIcon, X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const [selectedImage, setSelectedImage] = useState(null)
  const [filter, setFilter] = useState('all')

  const galleryImages = [
    {
      id: 1,
      title: 'Conference Presentation',
      category: 'speaking',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      date: 'Jun 2024',
    },
    {
      id: 2,
      title: 'Team Hackathon',
      category: 'events',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
      date: 'May 2024',
    },
    {
      id: 3,
      title: 'Office Setup',
      category: 'workspace',
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=400&fit=crop',
      date: 'Apr 2024',
    },
    {
      id: 4,
      title: 'Tech Meetup',
      category: 'events',
      image: 'https://images.unsplash.com/photo-1516534775068-bb57ce4b8b11?w=600&h=400&fit=crop',
      date: 'Mar 2024',
    },
    {
      id: 5,
      title: 'Speaking at Tech Summit',
      category: 'speaking',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      date: 'Feb 2024',
    },
    {
      id: 6,
      title: 'Award Ceremony',
      category: 'awards',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
      date: 'Jan 2024',
    },
    {
      id: 7,
      title: 'Development Workshop',
      category: 'speaking',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
      date: 'Dec 2023',
    },
    {
      id: 8,
      title: 'Team Collaboration',
      category: 'workspace',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      date: 'Nov 2023',
    },
    {
      id: 9,
      title: 'Mentorship Program',
      category: 'events',
      image: 'https://images.unsplash.com/photo-1516534775068-bb57ce4b8b11?w=600&h=400&fit=crop',
      date: 'Oct 2023',
    },
  ]

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'speaking', label: 'Speaking' },
    { id: 'events', label: 'Events' },
    { id: 'workspace', label: 'Workspace' },
    { id: 'awards', label: 'Awards' },
  ]

  const filteredImages =
    filter === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter)

  const currentImageIndex = filteredImages.findIndex(
    (img) => img.id === selectedImage?.id
  )

  const goToPrevious = () => {
    if (currentImageIndex > 0) {
      setSelectedImage(filteredImages[currentImageIndex - 1])
    }
  }

  const goToNext = () => {
    if (currentImageIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentImageIndex + 1])
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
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
              <ImageIcon className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Gallery</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Photo Gallery
            </h2>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 justify-center mb-12"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(cat.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === cat.id
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'glass glass-hover text-gray-300 hover:text-cyan-400'
                }`}
              >
                {cat.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Masonry Gallery */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                variants={itemVariants}
                layoutId={`image-${image.id}`}
                onClick={() => setSelectedImage(image)}
                className="relative group overflow-hidden rounded-lg cursor-pointer h-64"
              >
                <motion.img
                  src={image.image}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  whileHover={{ scale: 1.1 }}
                />

                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4"
                >
                  <h3 className="text-lg font-bold text-white mb-1">
                    {image.title}
                  </h3>
                  <p className="text-cyan-400 text-sm">{image.date}</p>
                </motion.div>

                {/* Zoom Icon */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.2 }}
                >
                  <div className="bg-cyan-500 text-white p-3 rounded-full">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Lightbox */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedImage(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-4xl max-h-screen flex items-center justify-center"
                >
                  {/* Close Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 p-2 bg-red-500/20 hover:bg-red-500/30 rounded-full text-red-400 z-10"
                  >
                    <X className="w-6 h-6" />
                  </motion.button>

                  {/* Image */}
                  <motion.img
                    layoutId={`image-${selectedImage.id}`}
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="rounded-lg max-w-full max-h-[80vh] object-contain"
                  />

                  {/* Navigation Buttons */}
                  {currentImageIndex > 0 && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={goToPrevious}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-full text-cyan-400"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </motion.button>
                  )}

                  {currentImageIndex < filteredImages.length - 1 && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={goToNext}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-full text-cyan-400"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </motion.button>
                  )}

                  {/* Image Info */}
                  <div className="absolute bottom-4 left-4 right-4 glass p-4 rounded-lg">
                    <h3 className="text-white font-bold mb-1">
                      {selectedImage.title}
                    </h3>
                    <p className="text-gray-400 text-sm">{selectedImage.date}</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
