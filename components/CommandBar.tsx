'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Activity, Network, Shield } from 'lucide-react'
import { getSystemStatus } from '@/lib/supabaseClient'
import AnimatedLogo from './AnimatedLogo'

/**
 * CommandBar Component
 * Top-right command menu with system status indicators
 * Displays: SYS: ONLINE, NODES: 4 ACTIVE, CLEARANCE: LEVEL 1
 * Expands to show navigation links
 */
export default function CommandBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [systemStatus, setSystemStatus] = useState({
    online: true,
    activeNodes: 4,
    pendingRequests: 0,
  })

  useEffect(() => {
    // Fetch system status on mount
    const fetchStatus = async () => {
      const status = await getSystemStatus()
      setSystemStatus(status)
    }
    fetchStatus()
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* Logo - fixed top left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="fixed top-0 left-0 z-50 p-6"
      >
        <AnimatedLogo 
          size={60}
          variant="compact"
          enableParallax={false}
          enableParticles={false}
        />
      </motion.div>

      {/* Command bar container - fixed top right */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="fixed top-0 right-0 z-50 p-6"
      >
        <div className="flex items-center gap-4">
          {/* System status indicators */}
          <div className="hidden md:flex items-center gap-4 font-mono text-xs text-tactical-glow">
            <div className="flex items-center gap-2">
              <Activity className="w-3 h-3" />
              <span>SYS: {systemStatus.online ? 'ONLINE' : 'OFFLINE'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Network className="w-3 h-3" />
              <span>NODES: {systemStatus.activeNodes} ACTIVE</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3" />
              <span>CLEARANCE: LEVEL 1</span>
            </div>
          </div>

          {/* Menu toggle button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-3 bg-tactical-graphite border border-tactical-olive/50 
                     hover:bg-tactical-olive/20 hover:border-tactical-olive
                     transition-all duration-200 group"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-5 h-5 text-tactical-glow" />
            ) : (
              <Menu className="w-5 h-5 text-tactical-glow" />
            )}
          </button>
        </div>
      </motion.div>

      {/* Expanded menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-tactical-black/90 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu content */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 h-full w-full md:w-96 
                       bg-tactical-charcoal border-l border-tactical-olive/30 z-50
                       p-8 overflow-y-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 p-2 hover:bg-tactical-olive/20 
                         transition-colors duration-200"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 text-tactical-glow" />
              </button>

              {/* Menu header with logo */}
              <div className="mb-8">
                <div className="flex items-center justify-center mb-4">
                  <AnimatedLogo 
                    size={80}
                    variant="compact"
                    enableParallax={false}
                    enableParticles={true}
                  />
                </div>
                <h2 className="font-mono text-tactical-amber text-sm mb-2">
                  COMMAND INTERFACE
                </h2>
                <div className="h-px bg-gradient-to-r from-tactical-olive to-transparent" />
              </div>

              {/* Navigation links */}
              <nav className="space-y-2">
                {[
                  { label: 'MISSION', id: 'mission' },
                  { label: 'NETWORK', id: 'ecosystem' },
                  { label: 'STATEMENT', id: 'statement' },
                  { label: 'ACCESS REQUEST', id: 'access' },
                ].map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-4 py-3 font-mono text-tactical-glow
                             hover:bg-tactical-olive/20 hover:text-tactical-amber
                             border border-transparent hover:border-tactical-olive/50
                             transition-all duration-200"
                  >
                    {item.label}
                  </motion.button>
                ))}
              </nav>

              {/* System info footer */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="h-px bg-gradient-to-r from-tactical-olive to-transparent mb-4" />
                <div className="font-mono text-xs text-tactical-slate space-y-1">
                  <p>SYSTEM STATUS: {systemStatus.online ? 'OPERATIONAL' : 'OFFLINE'}</p>
                  <p>ACTIVE NODES: {systemStatus.activeNodes}</p>
                  <p>CLEARANCE: RESTRICTED</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}





