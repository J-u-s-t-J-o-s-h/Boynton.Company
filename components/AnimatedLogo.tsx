'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import Image from 'next/image'

interface AnimatedLogoProps {
  className?: string
  size?: number
  enableParallax?: boolean
  enableParticles?: boolean
  variant?: 'default' | 'hero' | 'compact'
}

export default function AnimatedLogo({ 
  className = '', 
  size = 400,
  enableParallax = true,
  enableParticles = true,
  variant = 'default'
}: AnimatedLogoProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const logoRef = useRef<HTMLDivElement>(null)

  // Motion values for 3D transformation
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  // Smooth spring animation for rotation
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), {
    stiffness: 100,
    damping: 20
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), {
    stiffness: 100,
    damping: 20
  })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!logoRef.current || !enableParallax) return
      
      const rect = logoRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const x = (e.clientX - centerX) / (rect.width / 2)
      const y = (e.clientY - centerY) / (rect.height / 2)
      
      mouseX.set(x)
      mouseY.set(y)
      setMousePosition({ x, y })
    }

    if (enableParallax) {
      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [enableParallax, mouseX, mouseY])

  // Generate particle positions
  const particles = enableParticles ? Array.from({ length: 30 }, (_, i) => ({
    id: i,
    angle: (i / 30) * Math.PI * 2,
    distance: 100 + Math.random() * 100,
    size: 2 + Math.random() * 4,
    duration: 2 + Math.random() * 3,
    delay: Math.random() * 2
  })) : []

  const containerVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.5,
      rotateZ: -180
    },
    visible: { 
      opacity: 1,
      scale: 1,
      rotateZ: 0,
      transition: {
        duration: 1.5,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.1
      }
    }
  }

  const glowVariants = {
    initial: {
      boxShadow: '0 0 20px rgba(107, 124, 90, 0.3), 0 0 40px rgba(107, 124, 90, 0.2)'
    },
    hover: {
      boxShadow: [
        '0 0 20px rgba(107, 124, 90, 0.3), 0 0 40px rgba(107, 124, 90, 0.2)',
        '0 0 40px rgba(107, 124, 90, 0.6), 0 0 80px rgba(107, 124, 90, 0.4), 0 0 120px rgba(197, 157, 95, 0.3)',
        '0 0 20px rgba(107, 124, 90, 0.3), 0 0 40px rgba(107, 124, 90, 0.2)'
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    },
    pulse: {
      boxShadow: [
        '0 0 20px rgba(107, 124, 90, 0.4), 0 0 40px rgba(107, 124, 90, 0.2)',
        '0 0 40px rgba(107, 124, 90, 0.6), 0 0 80px rgba(107, 124, 90, 0.4)',
        '0 0 20px rgba(107, 124, 90, 0.4), 0 0 40px rgba(107, 124, 90, 0.2)'
      ],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }

  return (
    <motion.div
      ref={logoRef}
      className={`relative ${className}`}
      style={{ 
        width: size, 
        height: size,
        perspective: '1000px'
      }}
      variants={variant === 'hero' ? containerVariants : undefined}
      initial={variant === 'hero' ? 'hidden' : undefined}
      animate={variant === 'hero' ? 'visible' : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Orbiting particles */}
      {enableParticles && (
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute top-1/2 left-1/2 rounded-full bg-tactical-glow"
              style={{
                width: particle.size,
                height: particle.size,
              }}
              animate={{
                x: [
                  Math.cos(particle.angle) * particle.distance,
                  Math.cos(particle.angle + Math.PI) * particle.distance,
                  Math.cos(particle.angle) * particle.distance,
                ],
                y: [
                  Math.sin(particle.angle) * particle.distance,
                  Math.sin(particle.angle + Math.PI) * particle.distance,
                  Math.sin(particle.angle) * particle.distance,
                ],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1]
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: 'linear'
              }}
            />
          ))}
        </div>
      )}

      {/* Rotating ring effects */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-tactical-olive/20"
        animate={{
          rotate: 360,
          scale: isHovered ? 1.2 : 1
        }}
        transition={{
          rotate: {
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          },
          scale: {
            duration: 0.3
          }
        }}
        style={{
          filter: 'blur(1px)'
        }}
      />

      <motion.div
        className="absolute inset-0 rounded-full border-2 border-tactical-amber/10"
        animate={{
          rotate: -360,
          scale: isHovered ? 1.3 : 1.1
        }}
        transition={{
          rotate: {
            duration: 30,
            repeat: Infinity,
            ease: 'linear'
          },
          scale: {
            duration: 0.3
          }
        }}
        style={{
          filter: 'blur(2px)'
        }}
      />

      {/* Main logo container with 3D transform */}
      <motion.div
        className="relative w-full h-full flex items-center justify-center logo-3d-container"
        style={{
          rotateX: enableParallax ? rotateX : 0,
          rotateY: enableParallax ? rotateY : 0,
          transformStyle: 'preserve-3d'
        }}
        animate={isHovered ? 'hover' : 'pulse'}
        variants={glowVariants}
      >
        {/* Glow backdrop */}
        <motion.div
          className="absolute inset-0 bg-gradient-radial from-tactical-olive/20 via-transparent to-transparent rounded-full"
          animate={{
            scale: isHovered ? [1, 1.2, 1] : [1, 1.1, 1],
            opacity: isHovered ? [0.3, 0.6, 0.3] : [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Logo image */}
        <motion.div
          className="relative z-10"
          style={{
            width: '80%',
            height: '80%',
            filter: 'drop-shadow(0 0 20px rgba(107, 124, 90, 0.6))'
          }}
          animate={{
            filter: isHovered 
              ? [
                  'drop-shadow(0 0 20px rgba(107, 124, 90, 0.6))',
                  'drop-shadow(0 0 40px rgba(107, 124, 90, 0.8)) drop-shadow(0 0 60px rgba(197, 157, 95, 0.5))',
                  'drop-shadow(0 0 20px rgba(107, 124, 90, 0.6))'
                ]
              : 'drop-shadow(0 0 20px rgba(107, 124, 90, 0.6))'
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <Image
            src="/bx-logo.png"
            alt="BX Logo"
            fill
            className="object-contain"
            priority
          />
        </motion.div>

        {/* Animated corner accents */}
        {variant === 'hero' && (
          <>
            <motion.div
              className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-tactical-olive"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            />
            <motion.div
              className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-tactical-olive"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-tactical-olive"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-tactical-olive"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3, duration: 0.5 }}
            />
          </>
        )}
      </motion.div>

      {/* Scanline effect over logo */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden rounded-full"
        style={{ mixBlendMode: 'overlay' }}
      >
        <motion.div
          className="absolute w-full h-1 bg-gradient-to-b from-transparent via-tactical-glow to-transparent"
          animate={{
            top: ['-10%', '110%']
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </motion.div>

      {/* Status indicators (hero variant only) */}
      {variant === 'hero' && (
        <motion.div
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-4 items-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-tactical-glow"
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity
              }}
            />
            <span className="text-xs font-mono text-tactical-glow">SYSTEM ACTIVE</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

