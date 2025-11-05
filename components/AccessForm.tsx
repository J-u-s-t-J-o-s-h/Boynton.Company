'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Check, X, Loader2 } from 'lucide-react'
import { submitAccessRequest } from '@/lib/supabaseClient'

/**
 * AccessForm Component
 * Terminal-styled access request form
 * Integrated with Supabase for real submissions
 * Features: "ACCESS GRANTED" / "DENIED" animations
 */
export default function AccessForm() {
  const [formData, setFormData] = useState({
    name: '',
    affiliation: '',
    reason: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    // Simulate processing delay for dramatic effect
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const result = await submitAccessRequest(formData)

    if (result.success) {
      setStatus('success')
      setMessage('ACCESS REQUEST SUBMITTED // PENDING REVIEW')
      setFormData({ name: '', affiliation: '', reason: '' })
      
      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle')
        setMessage('')
      }, 5000)
    } else {
      setStatus('error')
      setMessage('SUBMISSION FAILED // CHECK CONNECTION')
      
      // Reset after 3 seconds
      setTimeout(() => {
        setStatus('idle')
        setMessage('')
      }, 3000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="access" className="section-container bg-tactical-black relative">
      {/* Background effects */}
      <div className="absolute inset-0 grid-background opacity-5" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <Lock className="w-8 h-8 text-tactical-amber" />
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Request Clearance
            </h2>
          </div>
          <p className="text-tactical-glow font-mono">
            Secure access protocol // All requests are logged and reviewed
          </p>
        </motion.div>

        {/* Terminal container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-tactical-charcoal border-2 border-tactical-olive/30 p-8 md:p-12
                   shadow-[0_0_50px_rgba(107,124,90,0.1)]"
        >
          {/* Terminal header */}
          <div className="border-b border-tactical-olive/30 pb-4 mb-8">
            <div className="flex items-center justify-between">
              <div className="font-mono text-tactical-amber text-sm">
                ACCESS REQUEST TERMINAL
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-tactical-glow rounded-full animate-pulse" />
                <span className="font-mono text-xs text-tactical-slate">SECURE</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name field */}
            <div>
              <label className="block font-mono text-sm text-tactical-glow mb-2">
                NAME:
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={status === 'submitting'}
                className="terminal-input w-full"
                placeholder="Enter full name..."
              />
            </div>

            {/* Affiliation field */}
            <div>
              <label className="block font-mono text-sm text-tactical-glow mb-2">
                AFFILIATION:
              </label>
              <input
                type="text"
                name="affiliation"
                value={formData.affiliation}
                onChange={handleChange}
                required
                disabled={status === 'submitting'}
                className="terminal-input w-full"
                placeholder="Organization or company..."
              />
            </div>

            {/* Reason field */}
            <div>
              <label className="block font-mono text-sm text-tactical-glow mb-2">
                REASON FOR CONTACT:
              </label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                required
                disabled={status === 'submitting'}
                rows={4}
                className="terminal-input w-full resize-none"
                placeholder="Describe your inquiry or request..."
              />
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={status === 'submitting'}
              whileHover={{ scale: status === 'submitting' ? 1 : 1.02 }}
              whileTap={{ scale: status === 'submitting' ? 1 : 0.98 }}
              className="command-button w-full relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    PROCESSING REQUEST...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    SUBMIT FOR REVIEW
                  </>
                )}
              </span>
            </motion.button>
          </form>

          {/* Status messages */}
          <AnimatePresence>
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mt-6 p-4 border-l-4 ${
                  status === 'success'
                    ? 'border-tactical-glow bg-tactical-olive/10'
                    : 'border-accent-danger bg-accent-danger/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  {status === 'success' ? (
                    <Check className="w-5 h-5 text-tactical-glow" />
                  ) : (
                    <X className="w-5 h-5 text-accent-danger" />
                  )}
                  <span className="font-mono text-sm text-white">{message}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Terminal footer */}
          <div className="mt-8 pt-6 border-t border-tactical-olive/30">
            <p className="font-mono text-xs text-tactical-slate">
              {'>'} All submissions are encrypted and stored securely
              <br />
              {'>'} Response time: 24-48 hours
              <br />
              {'>'} For urgent matters, contact directly through official channels
            </p>
          </div>
        </motion.div>

        {/* Security notice */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="font-mono text-xs text-tactical-slate">
            SECURE CONNECTION ESTABLISHED // SSL ENCRYPTED // IP LOGGED
          </p>
        </motion.div>
      </div>
    </section>
  )
}





