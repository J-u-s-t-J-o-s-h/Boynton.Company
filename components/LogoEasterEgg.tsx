'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedLogo from './AnimatedLogo'

/**
 * LogoEasterEgg Component
 * Press "CTRL + B + X" to trigger an explosive logo animation
 * Full-screen takeover with particle explosion
 */
export default function LogoEasterEgg() {
  const [isActive, setIsActive] = useState(false)
  const [keySequence, setKeySequence] = useState<string[]>([])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Build key sequence
      const newSequence = [...keySequence, e.key.toLowerCase()].slice(-3)
      setKeySequence(newSequence)

      // Check for "b" + "x" combo (with or without ctrl)
      if (e.ctrlKey && e.key.toLowerCase() === 'b') {
        e.preventDefault()
      }

      // Activate easter egg with B + X sequence or Ctrl+B+X
      if (
        (newSequence[newSequence.length - 2] === 'b' && newSequence[newSequence.length - 1] === 'x') ||
        (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'b')
      ) {
        setIsActive(true)
        setKeySequence([])

        // Auto-close after 5 seconds
        setTimeout(() => {
          setIsActive(false)
        }, 5000)
      }

      // ESC to close
      if (e.key === 'Escape' && isActive) {
        setIsActive(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [keySequence, isActive])

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-tactical-black"
        >
          {/* Explosive particle background */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(100)].map((_, i) => {
              const angle = (i / 100) * Math.PI * 2
              const distance = 100 + Math.random() * 600
              const duration = 2 + Math.random() * 3

              return (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                  style={{
                    background: i % 2 === 0 ? '#6B7C5A' : '#C59D5F',
                  }}
                  initial={{
                    x: 0,
                    y: 0,
                    scale: 0,
                    opacity: 1
                  }}
                  animate={{
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    scale: [0, 2, 0],
                    opacity: [1, 0.8, 0]
                  }}
                  transition={{
                    duration,
                    ease: 'easeOut'
                  }}
                />
              )
            })}
          </div>

          {/* Shockwave rings */}
          {[0, 0.3, 0.6].map((delay) => (
            <motion.div
              key={delay}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                       rounded-full border-4 border-tactical-olive"
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{
                duration: 2,
                delay,
                ease: 'easeOut'
              }}
              style={{ width: '400px', height: '400px' }}
            />
          ))}

          {/* Central logo with explosion effect */}
          <motion.div
            initial={{ scale: 0, rotateZ: -360 }}
            animate={{ 
              scale: [0, 1.2, 1],
              rotateZ: [360, 0, 0]
            }}
            transition={{ 
              duration: 1.5,
              ease: [0.34, 1.56, 0.64, 1] // Bounce easing
            }}
          >
            <AnimatedLogo 
              size={400}
              variant="hero"
              enableParallax={false}
              enableParticles={true}
            />
          </motion.div>

          {/* Text overlay */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-32 text-center"
          >
            <motion.h2
              className="text-4xl md:text-6xl font-bold text-tactical-amber mb-4 text-shadow-glow"
              animate={{
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              BOYNTON COMMAND
            </motion.h2>
            <motion.p
              className="text-tactical-glow font-mono text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              EASTER EGG ACTIVATED • PRESS ESC TO CLOSE
            </motion.p>
          </motion.div>

          {/* Corner HUD elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute top-8 left-8 font-mono text-xs text-tactical-glow"
          >
            <div>STATUS: ACTIVATED</div>
            <div>MODE: EASTER EGG</div>
            <div>LEVEL: CRAZY</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute top-8 right-8 font-mono text-xs text-tactical-glow text-right"
          >
            <div>PARTICLES: 100</div>
            <div>EFFECTS: MAXIMUM</div>
            <div>COOLNESS: ∞</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-8 left-8 font-mono text-xs text-tactical-slate"
          >
            SHORTCUT: B → X
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-8 right-8 font-mono text-xs text-tactical-slate"
          >
            AUTO-CLOSE: 5s
          </motion.div>

          {/* Close button */}
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            onClick={() => setIsActive(false)}
            className="absolute top-8 left-1/2 -translate-x-1/2 
                     px-6 py-3 bg-tactical-graphite border border-tactical-olive
                     text-tactical-amber font-mono text-sm
                     hover:bg-tactical-olive/20 hover:scale-105
                     transition-all duration-200"
          >
            [ CLOSE ]
          </motion.button>

          {/* Scan lines effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, transparent 1px, transparent 2px, rgba(0,0,0,0.15) 3px)',
              opacity: 0.3
            }}
            animate={{
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear'
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

