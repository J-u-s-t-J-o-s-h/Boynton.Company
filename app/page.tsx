'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function UnderConstruction() {
  const [dots, setDots] = useState('')
  const [consoleLines, setConsoleLines] = useState<string[]>([])

  useEffect(() => {
    // Animated dots for loading effect
    const dotsInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.')
    }, 500)

    // Console-style message animation
    const messages = [
      '> Initializing Boynton Command Network...',
      '> Loading tactical systems...',
      '> Establishing secure connections...',
      '> Calibrating ecosystem protocols...',
      '> System deployment in progress...',
      '> STATUS: UNDER CONSTRUCTION'
    ]

    let currentIndex = 0
    const consoleInterval = setInterval(() => {
      if (currentIndex < messages.length) {
        setConsoleLines(prev => [...prev, messages[currentIndex]])
        currentIndex++
      } else {
        clearInterval(consoleInterval)
      }
    }, 600)

    return () => {
      clearInterval(dotsInterval)
      clearInterval(consoleInterval)
    }
  }, [])

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Scanline effect */}
      <div className="scanline" />

      <main className="relative min-h-screen w-full flex items-center justify-center bg-tactical-black px-4">
        {/* Background grid */}
        <div className="absolute inset-0 grid-background opacity-30" />

        {/* Central glowing orb effect */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] bg-tactical-olive/10 rounded-full blur-[120px] animate-pulse-glow" />
        </div>

        {/* Content container */}
        <div className="relative z-10 max-w-4xl w-full space-y-12 text-center">
          
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="relative w-32 h-32 filter-glow-tactical animate-tactical-pulse">
              <Image
                src="/bx-logo.png"
                alt="Boynton Company"
                width={128}
                height={128}
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-tactical-glow text-shadow-glow tracking-tight">
              BOYNTON<span className="text-tactical-amber">.COMPANY</span>
            </h1>
            <div className="h-px w-64 mx-auto bg-gradient-to-r from-transparent via-tactical-olive to-transparent" />
          </div>

          {/* Terminal-style console */}
          <div className="bg-tactical-charcoal/50 border border-tactical-olive/30 rounded-lg p-8 backdrop-blur-sm font-mono text-left max-w-2xl mx-auto">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-tactical-olive/20">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-2 text-tactical-slate text-sm">boynton-terminal</span>
            </div>
            
            <div className="space-y-2 text-tactical-glow text-sm md:text-base">
              {consoleLines.map((line, index) => (
                <div key={index} className="animate-pulse">
                  {line}
                </div>
              ))}
              <div className="text-tactical-amber">
                $ awaiting deployment{dots}
                <span className="inline-block w-2 h-4 bg-tactical-amber ml-1 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Status message */}
          <div className="space-y-6">
            <p className="text-tactical-slate text-lg md:text-xl font-mono">
              <span className="text-tactical-amber">⚡</span> SITE UNDER CONSTRUCTION <span className="text-tactical-amber">⚡</span>
            </p>
            <p className="text-tactical-slate/70 text-sm md:text-base max-w-xl mx-auto">
              Our command network is being assembled. Check back soon for the full tactical experience.
            </p>
          </div>

          {/* Contact info */}
          <div className="pt-8">
            <a 
              href="mailto:contact@boynton.company"
              className="inline-flex items-center gap-2 px-6 py-3 bg-tactical-graphite border border-tactical-olive/50 text-tactical-glow font-mono uppercase tracking-wider transition-all duration-200 hover:bg-tactical-olive/20 hover:border-tactical-olive hover:shadow-[0_0_15px_rgba(107,124,90,0.4)]"
            >
              <span>→</span> Contact Command
            </a>
          </div>

        </div>

        {/* Animated corner brackets */}
        <div className="absolute top-8 left-8 text-tactical-olive/30 text-6xl font-mono animate-pulse">[</div>
        <div className="absolute top-8 right-8 text-tactical-olive/30 text-6xl font-mono animate-pulse">]</div>
        <div className="absolute bottom-8 left-8 text-tactical-olive/30 text-6xl font-mono animate-pulse">[</div>
        <div className="absolute bottom-8 right-8 text-tactical-olive/30 text-6xl font-mono animate-pulse">]</div>

      </main>
    </>
  )
}





