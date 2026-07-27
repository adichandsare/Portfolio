import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Coffee, Code, Sparkles, Zap, Bug, Rocket } from 'lucide-react'

const Loader = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [showFinalMessage, setShowFinalMessage] = useState(false)

  // Main loading sequence
  const loadingSequence = [
    { emoji: '☁️', text: 'Waking up...', icon: Coffee },
    { emoji: '💻', text: 'Opening VS Code...', icon: Code },
    { emoji: '🚀', text: 'Loading portfolio...', icon: Rocket },
    { emoji: '✨', text: 'Almost ready...', icon: Sparkles },
  ]

  // Random funny developer messages
  const funnyMessages = [
    { emoji: '☕', text: 'Brewing coffee...', icon: Coffee },
    { emoji: '🤖', text: 'Initializing AI...', icon: Sparkles },
  ]

  // Insert random funny messages into sequence
  const [messages] = useState(() => {
    const sequence = [...loadingSequence]
    // Insert 1 random funny message
    const randomMsg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)]
    const randomPos = Math.floor(Math.random() * (sequence.length - 1)) + 1
    sequence.splice(randomPos, 0, randomMsg)
    return sequence
  })

  // Typewriter effect
  useEffect(() => {
    if (currentStep < messages.length) {
      const currentMessage = messages[currentStep].text
      let charIndex = 0
      setDisplayText('')

      const typeInterval = setInterval(() => {
        if (charIndex <= currentMessage.length) {
          setDisplayText(currentMessage.substring(0, charIndex))
          charIndex++
        } else {
          clearInterval(typeInterval)
        }
      }, 60) // Faster typewriter

      return () => clearInterval(typeInterval)
    }
  }, [currentStep, messages])

  // Progress and step management
  useEffect(() => {
    const totalDuration = 5000 // 5 seconds - quick and smooth
    const stepDuration = totalDuration / messages.length
    const progressInterval = 16 // 60fps

    const stepTimer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < messages.length - 1) {
          return prev + 1
        } else {
          clearInterval(stepTimer)
          setShowFinalMessage(true)
          return prev
        }
      })
    }, stepDuration)

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          return Math.min(prev + (100 / (totalDuration / progressInterval)), 100)
        }
        return prev
      })
    }, progressInterval)

    return () => {
      clearInterval(stepTimer)
      clearInterval(progressTimer)
    }
  }, [messages.length])

  // Floating particles - reduced for performance
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
  }))

  const CurrentIcon = messages[currentStep]?.icon || Sparkles

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0A2947 0%, #0A2947 100%)',
      }}
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-gradient-radial from-accent/30 to-transparent blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-radial from-highlight/20 to-transparent blur-3xl"
        />
      </div>

      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-highlight/30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl">
        <AnimatePresence mode="wait">
          {!showFinalMessage ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Icon Animation */}
              <motion.div
                key={currentStep}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="flex justify-center"
              >
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    className="absolute inset-0 bg-accent/20 rounded-full blur-xl"
                  />
                  <div className="relative glass p-8 rounded-full">
                    <CurrentIcon className="w-16 h-16 text-accent" strokeWidth={1.5} />
                  </div>
                </div>
              </motion.div>

              {/* Emoji */}
              <motion.div
                key={`emoji-${currentStep}`}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                className="text-7xl"
              >
                {messages[currentStep]?.emoji}
              </motion.div>

              {/* Status Text with Typewriter */}
              <div className="min-h-[60px]">
                <motion.p
                  className="text-2xl md:text-3xl font-semibold text-highlight"
                  style={{ fontFamily: 'monospace' }}
                >
                  {displayText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="text-accent"
                  >
                    |
                  </motion.span>
                </motion.p>
              </div>

              {/* Progress Bar */}
              <div className="space-y-4">
                <div className="relative h-3 bg-primary/50 rounded-full overflow-hidden backdrop-blur-sm border border-accent/20">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent via-highlight to-accent rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>

                {/* Percentage */}
                <motion.p
                  className="text-accent text-lg font-bold font-mono"
                  key={Math.floor(progress)}
                >
                  {Math.floor(progress)}%
                </motion.p>
              </div>

              {/* Step Indicator */}
              <div className="flex justify-center gap-2 pt-4">
                {messages.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`h-1.5 rounded-full transition-all ${
                      index <= currentStep ? 'bg-accent w-8' : 'bg-accent/20 w-1.5'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="space-y-6"
            >
              {/* Final Icon */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 360],
                }}
                transition={{
                  scale: { duration: 2, repeat: Infinity },
                  rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                }}
                className="flex justify-center"
              >
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    className="absolute inset-0 bg-accent rounded-full blur-2xl"
                  />
                  <Rocket className="relative w-24 h-24 text-accent" strokeWidth={1.5} />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gradient">
                  Developer is ready
                </h2>
                <p className="text-xl text-highlight/80">
                  Welcome to my digital world ✨
                </p>
              </motion.div>

              {/* Sparkle Effect */}
              <div className="flex justify-center gap-3">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  >
                    <Sparkles className="w-6 h-6 text-accent" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default Loader
