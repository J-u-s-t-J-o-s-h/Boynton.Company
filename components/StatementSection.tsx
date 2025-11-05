'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * StatementSection Component
 * Cinematic bold text: "We build what others say can't be built."
 * Background: pulsing wireframe/schematic animation
 */
export default function StatementSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      id="statement"
      className="section-container bg-tactical-charcoal/50 relative overflow-hidden"
    >
      {/* Wireframe background animation */}
      <div className="absolute inset-0 opacity-10">
        {/* Grid lines */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`h-${i}`}
            className="absolute w-full h-px bg-tactical-olive"
            style={{ top: `${i * 5}%` }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`v-${i}`}
            className="absolute h-full w-px bg-tactical-olive"
            style={{ left: `${i * 5}%` }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}

        {/* Pulsing schematic circles */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.circle
            cx="20%"
            cy="30%"
            r="100"
            fill="none"
            stroke="rgba(107, 124, 90, 0.2)"
            strokeWidth="1"
            animate={{
              r: [80, 120, 80],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />
          <motion.circle
            cx="80%"
            cy="70%"
            r="80"
            fill="none"
            stroke="rgba(107, 124, 90, 0.2)"
            strokeWidth="1"
            animate={{
              r: [60, 100, 60],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: 1,
            }}
          />
          <motion.circle
            cx="50%"
            cy="50%"
            r="150"
            fill="none"
            stroke="rgba(107, 124, 90, 0.2)"
            strokeWidth="1"
            strokeDasharray="5,5"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </svg>
      </div>

      {/* Cursor tracking spotlight */}
      <motion.div
        className="absolute w-96 h-96 bg-tactical-olive/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          x: mousePosition.x - 192,
          y: mousePosition.y - 192,
        }}
        transition={{
          type: 'spring',
          stiffness: 50,
          damping: 20,
        }}
      />

      {/* Main statement */}
      <div className="relative z-10 max-w-6xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
        >
          {/* Main headline */}
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-white">We build what</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-tactical-glow to-tactical-amber">
              others say can&apos;t be built.
            </span>
          </motion.h2>

          {/* Accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-transparent via-tactical-olive to-transparent mx-auto max-w-2xl mb-12"
          />

          {/* Supporting text */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="space-y-6 max-w-3xl mx-auto"
          >
            <p className="text-lg md:text-xl text-tactical-glow leading-relaxed">
              Complex problems demand precise solutions. We operate at the frontier
              of what&apos;s technically possible, turning theoretical concepts into
              deployed systems.
            </p>
            <p className="text-md md:text-lg text-tactical-slate font-mono">
              No compromises. No shortcuts. Only results.
            </p>
          </motion.div>

          {/* Stats/metrics display */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            {[
              { value: '3', label: 'ACTIVE SUBSIDIARIES', unit: 'NODES' },
              { value: '100%', label: 'OPERATIONAL UPTIME', unit: 'SYS' },
              { value: '∞', label: 'MISSION SCOPE', unit: 'RANGE' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-tactical-olive/5 blur-xl group-hover:bg-tactical-olive/10 transition-all duration-300" />
                <div className="relative bg-tactical-graphite/50 border border-tactical-olive/30 p-6
                             group-hover:border-tactical-olive/70 transition-all duration-300">
                  <div className="text-4xl md:text-5xl font-bold text-tactical-amber mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono text-tactical-glow mb-1">{stat.label}</div>
                  <div className="text-xs font-mono text-tactical-slate">[{stat.unit}]</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Corner technical details */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-8 font-mono text-xs text-tactical-slate space-y-1"
      >
        <p>SYSTEM_ID: BOYNTON_CORE_01</p>
        <p>STATUS: FULLY_OPERATIONAL</p>
        <p>CLEARANCE: RESTRICTED</p>
      </motion.div>
    </section>
  )
}





