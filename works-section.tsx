'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const works = [
  {
    id: 1,
    title: 'Neural Interface',
    category: 'Research',
    year: '2025',
    description: 'Bridging consciousness and computation through advanced pattern recognition.',
  },
  {
    id: 2,
    title: 'Quantum Observation',
    category: 'Innovation',
    year: '2025',
    description: 'Redefining measurement at the edge of physical possibility.',
  },
  {
    id: 3,
    title: 'Synthetic Cognition',
    category: 'Development',
    year: '2025',
    description: 'Building artificial minds that understand, not just process.',
  },
  {
    id: 4,
    title: 'Data Singularity',
    category: 'Analysis',
    year: '2025',
    description: 'Converging infinite streams into actionable intelligence.',
  },
]

function WorkCard({ work, index }: { work: typeof works[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <div className="relative p-8 md:p-10 bg-white/[0.02] border border-white/5 rounded-sm overflow-hidden transition-all duration-500 hover:bg-white/[0.04] hover:border-white/10">
        {/* Glow effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div 
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 0%, transparent 70%)'
            }}
          />
        </div>
        
        {/* Top line - category and year */}
        <div className="flex items-center justify-between mb-8">
          <span 
            className="text-white/30 text-[10px] tracking-[0.3em] uppercase"
            style={{ fontWeight: 300 }}
          >
            {work.category}
          </span>
          <span 
            className="text-white/20 text-[10px] tracking-[0.2em]"
            style={{ fontWeight: 300 }}
          >
            {work.year}
          </span>
        </div>
        
        {/* Title */}
        <h3 
          className="text-white text-xl md:text-2xl lg:text-3xl mb-4 transition-all duration-300 group-hover:text-white/90"
          style={{ fontWeight: 200 }}
        >
          {work.title}
        </h3>
        
        {/* Description */}
        <p 
          className="text-white/30 text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/40"
          style={{ fontWeight: 300 }}
        >
          {work.description}
        </p>
        
        {/* Bottom hover indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/0 to-transparent group-hover:via-white/20 transition-all duration-500" />
      </div>
    </motion.div>
  )
}

export function WorksSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section 
      ref={sectionRef}
      id="works" 
      className="relative w-full bg-[#020202] py-32 md:py-40"
    >
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <span 
            className="text-white/30 text-[10px] md:text-xs tracking-[0.4em] uppercase"
            style={{ fontWeight: 300 }}
          >
            02 / Works
          </span>
        </motion.div>
        
        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {works.map((work, index) => (
            <WorkCard key={work.id} work={work} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
