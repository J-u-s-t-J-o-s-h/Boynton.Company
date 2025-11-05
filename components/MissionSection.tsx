'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Cpu, Plane, FileText } from 'lucide-react'

/**
 * MissionSection Component
 * Explains Boynton Holdings with animated connectors
 * Three subsidiary logos: Boynton Dynamics, AeroScout Services, RegsGPT
 * Hover interactions reveal descriptors
 */
export default function MissionSection() {
  const [hoveredBrand, setHoveredBrand] = useState<string | null>(null)

  const subsidiaries = [
    {
      id: 'boynton-dynamics',
      name: 'Boynton Dynamics',
      tagline: 'Advanced Technology R&D',
      description: 'Engineering next-generation systems at the intersection of AI, automation, and physical infrastructure.',
      icon: Cpu,
      color: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/50',
    },
    {
      id: 'aeroscout',
      name: 'AeroScout Services',
      tagline: 'Aerial Intelligence Operations',
      description: 'Precision aerial systems for surveillance, mapping, and strategic reconnaissance missions.',
      icon: Plane,
      color: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/50',
    },
    {
      id: 'regsgpt',
      name: 'RegsGPT',
      tagline: 'AI-Powered Compliance',
      description: 'Intelligent regulatory navigation using advanced language models to decode complex compliance landscapes.',
      icon: FileText,
      color: 'from-amber-500/20 to-yellow-500/20',
      borderColor: 'border-amber-500/50',
    },
  ]

  return (
    <section id="mission" className="section-container bg-tactical-charcoal/30">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Engineering Order From Complexity.
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-tactical-glow leading-relaxed">
              Boynton Holdings is a strategic technology umbrella coordinating
              innovation across artificial intelligence, defense systems, automation,
              and aerial intelligence. We build the infrastructure others depend on.
            </p>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="accent-line mt-8"
          />
        </motion.div>

        {/* Subsidiaries grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {subsidiaries.map((brand, index) => {
            const Icon = brand.icon
            const isHovered = hoveredBrand === brand.id

            return (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                onMouseEnter={() => setHoveredBrand(brand.id)}
                onMouseLeave={() => setHoveredBrand(null)}
                className="relative group cursor-pointer"
              >
                {/* Connection line to center (visual effect) */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                  className="absolute -top-16 left-1/2 w-px h-16 bg-gradient-to-b 
                           from-tactical-olive/50 to-transparent origin-top
                           hidden md:block"
                />

                {/* Card */}
                <motion.div
                  animate={{
                    scale: isHovered ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`relative p-8 bg-gradient-to-br ${brand.color}
                           border ${brand.borderColor} backdrop-blur-sm
                           hover:border-tactical-olive transition-all duration-300`}
                >
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      animate={{
                        rotate: isHovered ? 360 : 0,
                      }}
                      transition={{ duration: 0.6 }}
                      className="p-4 bg-tactical-graphite border border-tactical-olive/30"
                    >
                      <Icon className="w-12 h-12 text-tactical-amber" />
                    </motion.div>
                  </div>

                  {/* Brand name */}
                  <h3 className="text-2xl font-bold text-center mb-2 text-white">
                    {brand.name}
                  </h3>

                  {/* Tagline */}
                  <p className="text-center text-tactical-amber font-mono text-sm mb-4">
                    {brand.tagline}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-tactical-olive/50 to-transparent mb-4" />

                  {/* Description - shows on hover */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: isHovered ? 1 : 0,
                      height: isHovered ? 'auto' : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-tactical-glow text-sm leading-relaxed">
                      {brand.description}
                    </p>
                  </motion.div>

                  {/* Hover indicator */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-tactical-olive origin-left"
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        {/* Central node indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex justify-center mt-20"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-tactical-olive/20 blur-xl" />
            <div className="relative px-8 py-4 bg-tactical-graphite border-2 border-tactical-olive">
              <p className="font-mono text-tactical-amber text-sm tracking-wider">
                BOYNTON HOLDINGS // COMMAND NODE
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}





