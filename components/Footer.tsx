'use client'

import { motion } from 'framer-motion'
import AnimatedLogo from './AnimatedLogo'

/**
 * Footer Component
 * Command-line styled footer with minimal copyright and links
 * Format: boynton.company © 2025 | Controlled Access | Status
 */
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-20 border-t border-tactical-olive/20 bg-tactical-charcoal/50">
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Logo section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <AnimatedLogo 
            size={100}
            variant="compact"
            enableParallax={true}
            enableParticles={false}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4
                   font-mono text-xs text-tactical-slate"
        >
          {/* Copyright */}
          <div>
            <span className="text-tactical-glow">boynton.company</span>
            <span className="mx-2">©</span>
            <span>{currentYear}</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="#access"
              className="hover:text-tactical-amber transition-colors duration-200"
            >
              Controlled Access
            </a>
            <span className="text-tactical-olive">|</span>
            <button
              onClick={() => alert('System Status: All nodes operational')}
              className="hover:text-tactical-amber transition-colors duration-200"
            >
              Status
            </button>
            <span className="text-tactical-olive">|</span>
            <a
              href="#mission"
              className="hover:text-tactical-amber transition-colors duration-200"
            >
              Terms
            </a>
          </div>

          {/* Status indicator */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-tactical-glow rounded-full animate-pulse" />
            <span className="text-tactical-glow">ONLINE</span>
          </div>
        </motion.div>

        {/* Command prompt style decoration */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 h-px bg-gradient-to-r from-transparent via-tactical-olive/30 to-transparent"
        />
      </div>
    </footer>
  )
}





