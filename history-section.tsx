'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const timeline = [
  {
    year: 'Early 2025',
    title: 'The First Sketch',
    description: 'A single dot drawn on paper. The seed of an idea—observation as the foundation of all understanding.',
  },
  {
    year: 'Spring 2025',
    title: 'Orbital Geometry',
    description: 'The spiral rings emerge. Each segment representing a different facet of perception, rotating in harmony.',
  },
  {
    year: 'Summer 2025',
    title: 'Digital Translation',
    description: 'From paper to pixel. The hand-drawn concept transforms into a living, breathing digital entity.',
  },
  {
    year: 'Autumn 2025',
    title: 'Brand Manifestation',
    description: 'THE DOT becomes more than a logo—it becomes a philosophy. A commitment to clarity in complexity.',
  },
  {
    year: 'Present',
    title: 'Infinite Observation',
    description: 'The journey continues. Every project, every insight, every breakthrough adds to our understanding.',
  },
]

function TimelineItem({ item, index, isLast }: { item: typeof timeline[0]; index: number; isLast: boolean }) {
  const itemRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(itemRef, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-8 md:pl-12"
    >
      {/* Timeline line */}
      {!isLast && (
        <div 
          className="absolute left-0 top-3 bottom-0 w-px"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 100%)'
          }}
        />
      )}
      
      {/* Timeline dot */}
      <div className="absolute left-0 top-2 -translate-x-1/2">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
          className="w-2 h-2 bg-white/40 rounded-full"
        />
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: index * 0.15 + 0.4 }}
          className="absolute inset-0 w-2 h-2 bg-white/10 rounded-full animate-ping"
          style={{ animationDuration: '3s' }}
        />
      </div>
      
      {/* Content */}
      <div className="pb-16 md:pb-20">
        {/* Year */}
        <span 
          className="text-white/20 text-[10px] tracking-[0.3em] uppercase block mb-3"
          style={{ fontWeight: 300 }}
        >
          {item.year}
        </span>
        
        {/* Title */}
        <h3 
          className="text-white text-xl md:text-2xl mb-4"
          style={{ fontWeight: 200 }}
        >
          {item.title}
        </h3>
        
        {/* Description */}
        <p 
          className="text-white/35 text-sm md:text-base leading-relaxed max-w-md"
          style={{ fontWeight: 300 }}
        >
          {item.description}
        </p>
      </div>
    </motion.div>
  )
}

export function HistorySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section 
      ref={sectionRef}
      id="history" 
      className="relative w-full bg-[#030303] py-32 md:py-40"
    >
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-6 md:px-12">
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
            03 / History
          </span>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-white text-3xl md:text-4xl lg:text-5xl mt-8"
            style={{ fontWeight: 100 }}
          >
            From sketch to symbol
          </motion.h2>
        </motion.div>
        
        {/* Timeline */}
        <div className="relative">
          {timeline.map((item, index) => (
            <TimelineItem 
              key={item.title} 
              item={item} 
              index={index}
              isLast={index === timeline.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
