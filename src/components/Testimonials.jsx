import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, MessageCircle } from 'lucide-react'

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'Tech Innovations Inc.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      text: "Working with this developer was an absolute pleasure. They delivered exceptional quality code, met all deadlines, and went above and beyond expectations. Their attention to detail and problem-solving skills are outstanding.",
      rating: 5,
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CTO',
      company: 'Digital Solutions Ltd.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      text: 'A true fullstack expert. Not only did they build scalable systems, but also mentored our junior team members. Their architectural decisions have significantly improved our application performance.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Startup Founder',
      company: 'StartUp Hub',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      text: 'I cannot recommend them highly enough. They transformed our MVP into a production-ready platform. Their technical expertise combined with excellent communication made the entire process smooth.',
      rating: 5,
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Engineering Lead',
      company: 'Code Academy',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      text: 'Exceptionally talented developer with great communication skills. They presented complex ideas clearly and contributed significantly to our team culture. A valuable addition to any project.',
      rating: 5,
    },
    {
      id: 5,
      name: 'Lisa Wang',
      role: 'Design Director',
      company: 'Creative Studio',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      text: 'Amazing collaboration with our design team. They implemented every pixel-perfect design while maintaining clean code. The attention to both aesthetics and performance was impressive.',
      rating: 5,
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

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
              <MessageCircle className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Testimonials</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              What People Say
            </h2>
          </motion.div>

          {/* Carousel */}
          <motion.div variants={itemVariants} className="relative">
            {/* Testimonial Card */}
            <div className="glass glass-hover p-8 lg:p-12 rounded-lg relative min-h-96">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonials[currentIndex].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-500 text-yellow-500"
                      />
                    )
                  )}
                </div>

                {/* Quote */}
                <p className="text-xl text-gray-300 leading-relaxed italic">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-cyan-500/20">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full border-2 border-cyan-500/30"
                  />
                  <div>
                    <p className="font-bold text-cyan-400">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {testimonials[currentIndex].role} at{' '}
                      <span className="text-purple-400">
                        {testimonials[currentIndex].company}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Navigation Buttons */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-full text-cyan-400 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-full text-cyan-400 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </motion.div>

          {/* Indicators */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-2"
          >
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 w-8'
                    : 'bg-cyan-500/30 hover:bg-cyan-500/50'
                }`}
              />
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="glass glass-hover p-8 rounded-lg mt-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Reviews', value: '50+' },
                { label: 'Avg Rating', value: '4.9/5' },
                { label: 'Repeat Clients', value: '80%' },
                { label: 'Recommendations', value: '100%' },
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
