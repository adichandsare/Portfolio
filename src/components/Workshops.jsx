import React, { useRef as useReactRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Users } from 'lucide-react'

export default function Workshops() {
  const ref = useReactRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const scrollContainerRef = useReactRef(null)

  const workshops = [
    {
      id: 1,
      title: 'React Performance Optimization',
      date: 'Jun 2024',
      location: 'San Francisco, CA',
      instructor: 'Kent C. Dodds',
      attendees: 240,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
    },
    {
      id: 2,
      title: 'Advanced TypeScript Patterns',
      date: 'May 2024',
      location: 'New York, NY',
      instructor: 'Matt Pocock',
      attendees: 185,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop',
    },
    {
      id: 3,
      title: 'GraphQL Mastery',
      date: 'Apr 2024',
      location: 'Austin, TX',
      instructor: 'Eve Porcello',
      attendees: 150,
      image: 'https://images.unsplash.com/photo-1516534775068-bb57ce4b8b11?w=400&h=250&fit=crop',
    },
    {
      id: 4,
      title: 'Kubernetes Deep Dive',
      date: 'Mar 2024',
      location: 'Seattle, WA',
      instructor: 'Kelsey Hightower',
      attendees: 200,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop',
    },
    {
      id: 5,
      title: 'Web Performance Summit',
      date: 'Feb 2024',
      location: 'Berlin, Germany',
      instructor: 'Addy Osmani',
      attendees: 320,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
    },
  ]

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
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
              <Users className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Workshops</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text">
              Learning & Development
            </h2>
          </motion.div>

          {/* Carousel Container */}
          <motion.div variants={itemVariants} className="relative">
            {/* Scroll Buttons */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full text-white shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full text-white shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            {/* Carousel */}
            <div
              ref={scrollContainerRef}
              className="overflow-x-auto hide-scrollbar scroll-smooth"
            >
              <div className="flex gap-6 pb-4 px-12">
                {workshops.map((workshop) => (
                  <motion.div
                    key={workshop.id}
                    whileHover={{ y: -10 }}
                    className="flex-shrink-0 w-96 glass glass-hover p-6 rounded-lg group"
                  >
                    {/* Image */}
                    <div className="relative h-40 mb-4 rounded-lg overflow-hidden">
                      <img
                        src={workshop.image}
                        alt={workshop.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 bg-cyan-500/20 backdrop-blur border border-cyan-500/30 px-3 py-1 rounded-full text-xs text-cyan-400 font-semibold">
                        {workshop.attendees} attendees
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold text-cyan-400 mb-2 line-clamp-2">
                      {workshop.title}
                    </h3>
                    <p className="text-purple-400 font-semibold text-sm mb-3">
                      by {workshop.instructor}
                    </p>

                    {/* Details */}
                    <div className="space-y-2 text-sm text-gray-400 mb-4">
                      <p>{workshop.date}</p>
                      <p>{workshop.location}</p>
                    </div>

                    {/* Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-500/30 transition-all"
                    >
                      View Details
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Workshop Stats */}
          <motion.div
            variants={itemVariants}
            className="glass glass-hover p-8 rounded-lg mt-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Workshops Attended', value: 15 },
                { label: 'Total Hours', value: '240+' },
                { label: 'Certifications Earned', value: 8 },
                { label: 'Networking Contacts', value: '500+' },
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

      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
