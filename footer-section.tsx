'use client'

import { motion } from 'framer-motion'

export function FooterSection() {
  return (
    <footer className="relative w-full bg-[#020202] py-16 md:py-24">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <div className="w-10 h-10 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <div 
                className="absolute inset-0 border border-white/20 rounded-full"
              />
            </div>
            <span 
              className="text-white/50 text-sm tracking-[0.3em] uppercase"
              style={{ fontWeight: 200 }}
            >
              THE DOT
            </span>
          </motion.div>
          
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-white/20 text-xs tracking-[0.15em]"
            style={{ fontWeight: 300 }}
          >
            &copy; 2025 THE DOT. Observation to Understanding.
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
