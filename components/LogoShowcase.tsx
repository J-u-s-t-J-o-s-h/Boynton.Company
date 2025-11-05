'use client'

import { motion } from 'framer-motion'
import AnimatedLogo from './AnimatedLogo'

/**
 * LogoShowcase Component
 * Demonstration of all logo variants and effects
 * Use this as a testing ground for logo customization
 */
export default function LogoShowcase() {
  return (
    <section className="section-container bg-tactical-charcoal/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-tactical-amber mb-4">
            Logo Showcase
          </h2>
          <div className="h-px bg-gradient-to-r from-transparent via-tactical-olive to-transparent mx-auto max-w-md mb-4" />
          <p className="text-tactical-glow font-mono">
            All variants and configurations
          </p>
        </motion.div>

        {/* Grid of logo variants */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Hero Variant */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-tactical-graphite border border-tactical-olive/30 p-8 rounded-lg"
          >
            <div className="flex justify-center items-center h-64">
              <AnimatedLogo 
                size={200}
                variant="hero"
                enableParallax={true}
                enableParticles={true}
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-mono text-tactical-amber text-sm mb-2">HERO</h3>
              <p className="text-xs text-tactical-slate">
                Full effects • Parallax • Particles
              </p>
            </div>
          </motion.div>

          {/* Default Variant */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-tactical-graphite border border-tactical-olive/30 p-8 rounded-lg"
          >
            <div className="flex justify-center items-center h-64">
              <AnimatedLogo 
                size={200}
                variant="default"
                enableParallax={true}
                enableParticles={true}
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-mono text-tactical-amber text-sm mb-2">DEFAULT</h3>
              <p className="text-xs text-tactical-slate">
                Standard • Parallax • Particles
              </p>
            </div>
          </motion.div>

          {/* Compact Variant */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-tactical-graphite border border-tactical-olive/30 p-8 rounded-lg"
          >
            <div className="flex justify-center items-center h-64">
              <AnimatedLogo 
                size={100}
                variant="compact"
                enableParallax={false}
                enableParticles={false}
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-mono text-tactical-amber text-sm mb-2">COMPACT</h3>
              <p className="text-xs text-tactical-slate">
                Minimal • No parallax • No particles
              </p>
            </div>
          </motion.div>

          {/* Parallax Only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-tactical-graphite border border-tactical-olive/30 p-8 rounded-lg"
          >
            <div className="flex justify-center items-center h-64">
              <AnimatedLogo 
                size={150}
                variant="default"
                enableParallax={true}
                enableParticles={false}
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-mono text-tactical-amber text-sm mb-2">PARALLAX</h3>
              <p className="text-xs text-tactical-slate">
                3D tracking • No particles
              </p>
            </div>
          </motion.div>

          {/* Particles Only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-tactical-graphite border border-tactical-olive/30 p-8 rounded-lg"
          >
            <div className="flex justify-center items-center h-64">
              <AnimatedLogo 
                size={150}
                variant="default"
                enableParallax={false}
                enableParticles={true}
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-mono text-tactical-amber text-sm mb-2">PARTICLES</h3>
              <p className="text-xs text-tactical-slate">
                Orbiting effects • No parallax
              </p>
            </div>
          </motion.div>

          {/* Minimal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-tactical-graphite border border-tactical-olive/30 p-8 rounded-lg"
          >
            <div className="flex justify-center items-center h-64">
              <AnimatedLogo 
                size={120}
                variant="compact"
                enableParallax={false}
                enableParticles={false}
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-mono text-tactical-amber text-sm mb-2">MINIMAL</h3>
              <p className="text-xs text-tactical-slate">
                Clean • Static • Performance
              </p>
            </div>
          </motion.div>
        </div>

        {/* Technical specs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 bg-tactical-graphite/50 border border-tactical-olive/20 p-8 rounded-lg"
        >
          <h3 className="font-mono text-tactical-amber text-lg mb-4">Technical Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-sm text-tactical-glow">
            <div>
              <h4 className="text-white mb-2">Animations</h4>
              <ul className="space-y-1 text-xs text-tactical-slate">
                <li>• 3D Parallax (Spring Physics)</li>
                <li>• 30 Orbiting Particles</li>
                <li>• Rotating Ring Effects</li>
                <li>• Tactical Pulse Glow</li>
                <li>• Scanline Overlay</li>
                <li>• Hover Interactions</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-2">Performance</h4>
              <ul className="space-y-1 text-xs text-tactical-slate">
                <li>• GPU Accelerated</li>
                <li>• Next.js Image Optimized</li>
                <li>• Framer Motion Powered</li>
                <li>• Responsive Design</li>
                <li>• 60 FPS Target</li>
                <li>• Lazy Loading</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

