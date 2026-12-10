import { writeFileSync } from 'fs';
import { join } from 'path';

const base = '/Users/walex/norexglobal/src/components/corporate';

// Hero.tsx
writeFileSync(join(base, 'Hero.tsx'), `'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronDown, Play } from 'lucide-react'
import { HERO_SLIDES } from '@/data/site-data'

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  const next = useCallback(() => setCurrent((c) => (c + 1) % HERO_SLIDES.length), [])

  useEffect(() => {
    setIsLoaded(true)
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const slide = HERO_SLIDES[current]

  return (
    <section className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden" aria-label="Hero">
      {/* Background images */}
      <AnimatePresence mode="wait">
        <motion.div key={slide.id} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0">
          <Image src={slide.image} alt={slide.label} fill className="object-cover" priority={current === 0} quality={85} />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* Mesh gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 via-transparent to-brand-orange/10 mix-blend-overlay" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center">
        <div className="section-container">
          <AnimatePresence mode="wait">
            <motion.div key={slide.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="max-w-3xl">

              {/* Division label */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-semibold uppercase tracking-widest mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
                {slide.label}
              </motion.div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[1.05] tracking-tight mb-4">
                <span className="block">{slide.headline}</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-orange-300">
                  {slide.subheadline}
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg sm:text-xl text-white/80 max-w-xl leading-relaxed mb-10">
                {slide.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/divisions" className="btn-secondary group">
                  Explore Our Businesses
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/contact" className="btn-ghost">Contact Us</Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2">
          {HERO_SLIDES.map((s, i) => (
            <button key={s.id} onClick={() => setCurrent(i)}
              aria-label={\`Go to slide \${i + 1}\`}
              className={\`transition-all duration-500 rounded-full h-1.5 \${i === current ? 'w-8 bg-brand-orange' : 'w-1.5 bg-white/40 hover:bg-white/60'}\`} />
          ))}
        </div>

        {/* Scroll cue */}
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </div>
    </section>
  )
}
`);
console.log('Hero.tsx written');
