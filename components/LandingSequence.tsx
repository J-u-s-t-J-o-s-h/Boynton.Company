'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import AnimatedLogo from './AnimatedLogo'

/**
 * LandingSequence Component
 * Full viewport intro animation with "Boynton.Company" reveal
 * Central statement: "Precision. Power. Purpose."
 * Subtext: "The Boynton Holdings Network."
 * Features animated particle/grid background with stunning BX logo
 */
export default function LandingSequence() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [showLogo, setShowLogo] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20 - 10,
        y: (e.clientY / window.innerHeight) * 20 - 10,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    
    // Show logo after initial animation
    const logoTimer = setTimeout(() => {
      setShowLogo(true)
    }, 500)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(logoTimer)
    }
  }, [])

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Animated grid background */}
      <motion.div
        className="absolute inset-0 grid-background opacity-20"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />

      {/* Particle field effect */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-tactical-glow rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4">
        {/* Epic Logo Reveal */}
        {showLogo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1.5,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            className="mb-12 flex justify-center"
          >
            <AnimatedLogo 
              size={300}
              variant="hero"
              enableParallax={true}
              enableParticles={true}
            />
          </motion.div>
        )}

        {/* Company name reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="mb-8"
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-2
                     text-transparent bg-clip-text bg-gradient-to-r 
                     from-tactical-glow via-tactical-amber to-tactical-glow
                     animate-glow"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            BOYNTON
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 2.5 }}
            className="h-px bg-gradient-to-r from-transparent via-tactical-olive to-transparent mx-auto w-3/4"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.7 }}
            className="text-xl md:text-2xl font-mono text-tactical-amber mt-2 tracking-widest"
          >
            .COMPANY
          </motion.p>
        </motion.div>

        {/* Mission statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3 }}
          className="space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight text-shadow-glow">
            Precision. Power. Purpose.
          </h2>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.8, delay: 3.5 }}
            className="h-px bg-tactical-olive/50 mx-auto max-w-md"
          />
          <p className="text-lg md:text-xl text-tactical-glow font-mono">
            The Boynton Holdings Network.
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 4 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-tactical-slate"
          >
            <span className="font-mono text-xs">SCROLL</span>
            <div className="w-px h-12 bg-gradient-to-b from-tactical-olive to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Corner accents */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.5 }}
        className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-tactical-olive/30"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.5 }}
        className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-tactical-olive/30"
      />
      
      {/* Energy field background effects */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-tactical-olive/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-tactical-amber/5 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.7, 0.4]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1
        }}
      />
    </section>
  )
}





