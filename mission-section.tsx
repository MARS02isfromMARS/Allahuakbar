'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function MissionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section 
      ref={sectionRef}
      id="mission" 
      className="relative min-h-screen w-full bg-[#030303] flex items-center justify-center py-32 md:py-40"
    >
      {/* Background subtle gradient */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.02) 0%, transparent 70%)'
        }}
      />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 md:mb-16"
        >
          <span 
            className="text-white/30 text-[10px] md:text-xs tracking-[0.4em] uppercase"
            style={{ fontWeight: 300 }}
          >
            01 / Our Mission
          </span>
        </motion.div>
        
        {/* Main Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight md:leading-tight lg:leading-tight mb-12 md:mb-16"
          style={{ fontWeight: 100 }}
        >
          We transform the art of{' '}
          <span className="text-white/60">observation</span>{' '}
          into the science of{' '}
          <span className="text-white">understanding</span>.
        </motion.h2>
        
        {/* Supporting paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/40 text-base md:text-lg lg:text-xl max-w-2xl leading-relaxed"
          style={{ fontWeight: 300 }}
        >
          In a universe of infinite data points, we are the singularity that brings clarity. 
          THE DOT is not just a symbol—it is a philosophy. Every pattern begins with a single point 
          of focus. Every breakthrough starts with the courage to see what others overlook.
        </motion.p>
        
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 md:mt-24 h-px bg-gradient-to-r from-white/10 via-white/20 to-transparent origin-left"
        />
      </div>
    </section>
  )
}
