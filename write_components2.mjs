import { writeFileSync } from 'fs';
const C = '/Users/walex/norexglobal/src/components/corporate';

writeFileSync(C + '/DivisionsGrid.tsx', `'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { DIVISIONS } from '@/data/site-data'

export default function DivisionsGrid() {
  return (
    <section className="section-padding bg-neutral-50" aria-labelledby="div-heading">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label mb-6">Our Business Divisions</span>
          <h2 id="div-heading" className="text-display-md font-black text-neutral-900 mb-5">
            Three Divisions. <span className="text-gradient-brand">One Standard.</span>
          </h2>
          <p className="text-neutral-600 text-lg leading-relaxed">
            Each division is independently outstanding, united under the Norex promise of quality and value.
          </p>
        </motion.div>
        <div className="grid lg:grid-cols-3 gap-8">
          {DIVISIONS.map((d, i) => (
            <motion.article key={d.id} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-large hover:-translate-y-3 transition-all duration-500 border border-neutral-100">
              <div className="relative h-56 overflow-hidden">
                <Image src={d.image} alt={d.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-xs font-bold text-neutral-800">Division 0{i+1}</span>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-black text-neutral-900 mb-2 group-hover:text-brand-blue transition-colors">{d.name}</h3>
                <p className="text-brand-orange text-sm font-semibold mb-3">{d.tagline}</p>
                <p className="text-neutral-600 text-sm leading-relaxed mb-5">{d.description}</p>
                <div className="grid grid-cols-2 gap-1.5 mb-6">
                  {d.features.slice(0, 4).map((f) => (
                    <div key={f} className="flex items-center gap-1.5 text-xs text-neutral-600">
                      <CheckCircle2 size={12} className="text-brand-blue flex-shrink-0" /><span className="truncate">{f}</span>
                    </div>
                  ))}
                </div>
                <Link href={d.href} className="inline-flex items-center gap-2 text-brand-blue font-semibold text-sm hover:gap-3 transition-all">
                  Learn More <ArrowRight size={15} />
                </Link>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: \`linear-gradient(90deg, \${d.color}, \${d.accentColor})\` }} />
            </motion.article>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/divisions" className="btn-primary">View All Divisions <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}
`);
console.log('DivisionsGrid done');
