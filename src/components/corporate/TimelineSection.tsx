'use client'

import { motion } from 'framer-motion'
import { TIMELINE } from '@/data/site-data'

export default function TimelineSection() {
  return (
    <section className="section-padding bg-brand-blue relative overflow-hidden" aria-labelledby="timeline-heading">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-mesh-blue opacity-30" />
      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest border border-white/20 mb-6">
            Our Journey
          </span>
          <h2 id="timeline-heading" className="text-display-md font-black text-white mb-5">
            How We Got Here
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto leading-relaxed">
            From a vision to a thriving multi-division retail brand — the Norex story continues to unfold.
          </p>
        </div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-px bg-white/20 hidden md:block" />

          <div className="space-y-8 md:space-y-0">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={`${item.year}-${item.title}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`relative md:grid md:grid-cols-2 md:gap-8 items-center ${i % 2 === 0 ? '' : 'md:direction-rtl'}`}
              >
                {/* Year dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-brand-orange border-4 border-brand-blue hidden md:block z-10" style={{ top: '50%', transform: 'translate(-50%, -50%)' }} />

                {i % 2 === 0 ? (
                  <>
                    <div className="md:text-right md:pr-12">
                      <div className="inline-block bg-white rounded-2xl p-6 shadow-glass text-left mb-4 md:mb-0">
                        <span className="text-brand-orange font-black text-sm mb-2 block">{item.year}</span>
                        <h3 className="font-bold text-neutral-900 text-base mb-2">{item.title}</h3>
                        <p className="text-neutral-600 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                    <div className="hidden md:block" />
                  </>
                ) : (
                  <>
                    <div className="hidden md:block" />
                    <div className="md:pl-12">
                      <div className="inline-block bg-white rounded-2xl p-6 shadow-glass text-left mb-4 md:mb-0">
                        <span className="text-brand-orange font-black text-sm mb-2 block">{item.year}</span>
                        <h3 className="font-bold text-neutral-900 text-base mb-2">{item.title}</h3>
                        <p className="text-neutral-600 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
