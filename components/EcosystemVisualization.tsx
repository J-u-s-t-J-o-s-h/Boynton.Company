'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Cpu, Plane, FileText, Home } from 'lucide-react'

/**
 * EcosystemVisualization Component
 * SVG/Canvas orbital visualization with Boynton.Company at center
 * Subsidiary nodes orbit around with hover-triggered lightbox overlays
 */
export default function EcosystemVisualization() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.2) % 360)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const nodes = [
    {
      id: 'boynton-dynamics',
      name: 'Boynton Dynamics',
      description: 'Advanced Technology Research & Development',
      details: 'Engineering next-generation systems at the intersection of AI, automation, and physical infrastructure. Specializing in custom hardware solutions and intelligent systems integration.',
      icon: Cpu,
      angle: 0,
      color: '#60a5fa',
    },
    {
      id: 'aeroscout',
      name: 'AeroScout Services',
      description: 'Aerial Intelligence Operations',
      details: 'Precision aerial systems for surveillance, mapping, and strategic reconnaissance. Deploying cutting-edge drone technology for commercial and defense applications.',
      icon: Plane,
      angle: 120,
      color: '#34d399',
    },
    {
      id: 'regsgpt',
      name: 'RegsGPT',
      description: 'AI-Powered Compliance Intelligence',
      details: 'Intelligent regulatory navigation using advanced language models to decode complex compliance landscapes. Transforming regulatory complexity into strategic clarity.',
      icon: FileText,
      angle: 240,
      color: '#fbbf24',
    },
  ]

  const orbitRadius = 180

  return (
    <section id="ecosystem" className="section-container bg-tactical-black relative overflow-hidden">
      {/* Background grid animation */}
      <div className="absolute inset-0 grid-background opacity-5" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Network
          </h2>
          <p className="text-tactical-glow font-mono">
            Integrated operations across multiple domains
          </p>
        </motion.div>

        {/* Orbital visualization container */}
        <div className="relative w-full h-[600px] flex items-center justify-center">
          {/* SVG orbital paths */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Orbital ring */}
            <motion.circle
              cx="400"
              cy="300"
              r={orbitRadius}
              fill="none"
              stroke="rgba(107, 124, 90, 0.2)"
              strokeWidth="1"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
            />

            {/* Connection lines from center to nodes */}
            {nodes.map((node, index) => {
              const angle = (rotation + node.angle) * (Math.PI / 180)
              const x = 400 + orbitRadius * Math.cos(angle)
              const y = 300 + orbitRadius * Math.sin(angle)

              return (
                <motion.line
                  key={node.id}
                  x1="400"
                  y1="300"
                  x2={x}
                  y2={y}
                  stroke={node.color}
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                />
              )
            })}
          </svg>

          {/* Central node - Boynton Holdings */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                     w-32 h-32 flex items-center justify-center z-20"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-tactical-olive/30 blur-2xl animate-pulse-slow" />
              
              {/* Central node */}
              <div className="relative bg-tactical-graphite border-2 border-tactical-olive
                           w-32 h-32 flex flex-col items-center justify-center
                           shadow-[0_0_30px_rgba(107,124,90,0.5)]">
                <Home className="w-8 h-8 text-tactical-amber mb-2" />
                <span className="font-mono text-xs text-tactical-glow text-center px-2">
                  BOYNTON
                  <br />
                  HOLDINGS
                </span>
              </div>
            </div>
          </motion.div>

          {/* Orbiting subsidiary nodes */}
          {nodes.map((node, index) => {
            const angle = (rotation + node.angle) * (Math.PI / 180)
            const x = orbitRadius * Math.cos(angle)
            const y = orbitRadius * Math.sin(angle)
            const Icon = node.icon

            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                className="absolute top-1/2 left-1/2 z-10"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedNode(node.id)}
                  className="relative bg-tactical-charcoal border-2 hover:border-tactical-olive
                           w-24 h-24 flex flex-col items-center justify-center
                           transition-all duration-300 group cursor-pointer"
                  style={{ borderColor: node.color }}
                >
                  {/* Node glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
                    style={{ backgroundColor: `${node.color}30` }}
                  />
                  
                  <Icon className="w-6 h-6 mb-1 relative z-10" style={{ color: node.color }} />
                  <span className="font-mono text-[8px] text-center px-1 relative z-10 text-tactical-glow">
                    {node.name.split(' ')[0]}
                  </span>
                </motion.button>
              </motion.div>
            )
          })}
        </div>

        {/* Instruction hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-center text-tactical-slate font-mono text-sm mt-8"
        >
          Click nodes to view details
        </motion.p>
      </div>

      {/* Node details overlay */}
      <AnimatePresence>
        {selectedNode && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNode(null)}
              className="fixed inset-0 bg-tactical-black/90 backdrop-blur-sm z-40"
            />

            {/* Details panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                       w-full max-w-2xl z-50 px-4"
            >
              {(() => {
                const node = nodes.find((n) => n.id === selectedNode)
                if (!node) return null
                const Icon = node.icon

                return (
                  <div
                    className="bg-tactical-charcoal border-2 p-8"
                    style={{ borderColor: node.color }}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div
                          className="p-4 bg-tactical-graphite border"
                          style={{ borderColor: node.color }}
                        >
                          <Icon className="w-8 h-8" style={{ color: node.color }} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white">{node.name}</h3>
                          <p className="text-tactical-amber font-mono text-sm">
                            {node.description}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedNode(null)}
                        className="text-tactical-slate hover:text-tactical-amber transition-colors"
                      >
                        <span className="text-2xl">×</span>
                      </button>
                    </div>

                    {/* Divider */}
                    <div
                      className="h-px mb-6"
                      style={{
                        background: `linear-gradient(to right, transparent, ${node.color}80, transparent)`,
                      }}
                    />

                    {/* Details */}
                    <p className="text-tactical-glow leading-relaxed">{node.details}</p>

                    {/* Status */}
                    <div className="mt-6 flex items-center gap-2 font-mono text-xs text-tactical-slate">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: node.color }}
                      />
                      <span>STATUS: OPERATIONAL</span>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}





