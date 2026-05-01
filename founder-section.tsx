'use client'

import { motion } from 'framer-motion'

export function FounderSection() {
  return (
    <section id="founder" className="relative min-h-screen bg-[#030303] py-32 md:py-40">
      {/* Subtle gradient overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.02) 0%, transparent 70%)'
        }}
      />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24"
        >
          <span className="text-white/30 text-[10px] md:text-xs tracking-[0.4em] uppercase">
            Words from Founder
          </span>
          <div className="mt-4 w-12 h-[1px] bg-white/20" />
        </motion.div>
        
        {/* Quote content */}
        <div className="space-y-12">
          {/* Opening quote mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-white/10 text-8xl md:text-9xl font-serif leading-none select-none"
          >
            &ldquo;
          </motion.div>
          
          {/* Main quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <p className="text-white/90 text-lg md:text-xl lg:text-2xl font-extralight leading-relaxed tracking-wide">
              I am Mohammad Marshad Bin Khaled, an aspiring and young astronomer, astrophotographer and space enthusiast.
            </p>
            <p className="text-white/90 text-lg md:text-xl lg:text-2xl font-extralight leading-relaxed tracking-wide">
              I dream of a Bangladesh where Astronomy and space exploration will no longer be a dream, but a reality. Where a toddler seeing the stars from his balcony will understand the science behind it.
            </p>
            <p className="text-white/90 text-lg md:text-xl lg:text-2xl font-extralight leading-relaxed tracking-wide">
              He will ask his teachers and parents, learn questioning and observation the same thing I did in my very early years!
            </p>
          </motion.blockquote>
          
          {/* Founder attribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="pt-8 border-t border-white/10"
          >
            <p className="text-white/60 text-sm md:text-base tracking-[0.2em] uppercase font-light">
              Mohammad Marshad Bin Khaled
            </p>
            <p className="text-white/30 text-xs md:text-sm tracking-[0.15em] uppercase mt-2">
              Founder &amp; Visionary
            </p>
          </motion.div>
        </div>
        
        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="absolute right-6 md:right-12 bottom-32 md:bottom-40"
        >
          <div className="w-1 h-24 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}
