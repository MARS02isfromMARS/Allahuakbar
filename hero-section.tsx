'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import dynamic from 'next/dynamic'

const Scene3D = dynamic(
  () => import('@/components/scene-3d').then((mod) => mod.Scene3D),
  { ssr: false }
)

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  })
  
  // Parallax and scale transforms
  const logoScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.3])
  const logoOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 100])
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  return (
    <section 
      ref={sectionRef}
      id="home" 
      className="relative min-h-screen w-full overflow-hidden bg-[#030303]"
    >
      {/* 3D Scene with scroll-based transforms */}
      <motion.div 
        className="absolute inset-0"
        style={{ scale: logoScale, opacity: logoOpacity }}
      >
        <Scene3D />
      </motion.div>
      
      {/* Text Overlay */}
      <motion.div 
        className="absolute inset-0 flex flex-col items-center justify-end pb-24 md:pb-32 pointer-events-none z-10"
        style={{ y: textY, opacity: textOpacity }}
      >
        {/* Brand Name */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[0.4em] sm:tracking-[0.5em] md:tracking-[0.6em] lg:tracking-[0.7em] uppercase mb-3 md:mb-5 select-none"
          style={{ fontWeight: 100 }}
        >
          THE DOT
        </motion.h1>
        
        {/* Slogan */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/50 text-[10px] sm:text-xs md:text-sm lg:text-base tracking-[0.25em] sm:tracking-[0.3em] md:tracking-[0.4em] uppercase select-none"
          style={{ fontWeight: 200 }}
        >
          Observation to Understanding
        </motion.p>
      </motion.div>
      
      {/* Estd. 2025 - Vertical text in bottom-right */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1.2 }}
        className="absolute bottom-8 right-6 md:right-10 z-10 pointer-events-none"
        style={{ opacity: textOpacity }}
      >
        <p 
          className="text-white/20 text-[10px] tracking-[0.2em] uppercase select-none"
          style={{ 
            fontWeight: 300,
            writingMode: 'vertical-rl',
            textOrientation: 'mixed'
          }}
        >
          Estd. 2025
        </p>
      </motion.div>
      
      {/* Vignette overlays */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(0,0,0,0.6) 100%)',
          zIndex: 5
        }}
      />
      
      <div 
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(3,3,3,0.8) 0%, transparent 100%)',
          zIndex: 5
        }}
      />
      
      <div 
        className="absolute bottom-0 left-0 right-0 h-48 md:h-64 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(3,3,3,0.95) 0%, transparent 100%)',
          zIndex: 5
        }}
      />
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
        style={{ opacity: textOpacity }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-transparent via-white/30 to-transparent"
        />
      </motion.div>
    </section>
  )
}
