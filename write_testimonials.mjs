import { writeFileSync } from 'fs';
const C = '/Users/walex/norexglobal/src/components/corporate';

writeFileSync(C + '/Testimonials.tsx', `'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '@/data/site-data'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length)
  const t = TESTIMONIALS[current]

  return (
    <section className="section-padding bg-neutral-50 overflow-hidden" aria-labelledby="testimonials-heading">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label mb-6">Customer Experiences</span>
          <h2 id="testimonials-heading" className="text-display-md font-black text-neutral-900 mb-5">
            What Our Customers <span className="text-gradient-brand">Say</span>
          </h2>
          <p className="text-neutral-600 text-lg leading-relaxed">Real stories from customers who shop at Norex Global every day.</p>
        </motion.div>
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-soft border border-neutral-100">
            <Quote className="absolute top-6 right-8 text-brand-blue/10" size={64} />
            <AnimatePresence mode="wait">
              <motion.div key={t.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={18} className="text-brand-orange fill-brand-orange" />
                  ))}
                </div>
                <p className="text-neutral-800 text-lg md:text-xl leading-relaxed italic mb-8">&ldquo;{t.content}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-neutral-900">{t.name}</p>
                    <p className="text-sm text-neutral-500">{t.role}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-brand-blue/8 text-brand-blue text-xs font-semibold">{t.division}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="p-3 rounded-full border border-neutral-200 hover:border-brand-blue hover:bg-brand-blue hover:text-white transition-all" aria-label="Previous">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} aria-label={\`Testimonial \${i+1}\`}
                  className={\`transition-all duration-300 rounded-full h-2 \${i === current ? 'w-6 bg-brand-blue' : 'w-2 bg-neutral-300 hover:bg-neutral-400'}\`} />
              ))}
            </div>
            <button onClick={next} className="p-3 rounded-full border border-neutral-200 hover:border-brand-blue hover:bg-brand-blue hover:text-white transition-all" aria-label="Next">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
`);
console.log('Testimonials done');
