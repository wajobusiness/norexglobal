import { writeFileSync } from 'fs';
const C = '/Users/walex/norexglobal/src/components/corporate';

writeFileSync(C + '/WhyChooseUs.tsx', `'use client'
import { motion } from 'framer-motion'
import { BadgeCheck, Tag, Star, Headphones, LayoutGrid, MapPin } from 'lucide-react'
import { WHY_CHOOSE } from '@/data/site-data'

const ICONS: Record<string, React.ReactNode> = {
  BadgeCheck: <BadgeCheck size={24} />, Tag: <Tag size={24} />, Star: <Star size={24} />,
  Headphones: <Headphones size={24} />, LayoutGrid: <LayoutGrid size={24} />, MapPin: <MapPin size={24} />,
}

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white" aria-labelledby="why-heading">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label mb-6">Why Choose Norex</span>
          <h2 id="why-heading" className="text-display-md font-black text-neutral-900 mb-5">
            What Makes Us <span className="text-gradient-brand">Different</span>
          </h2>
          <p className="text-neutral-600 text-lg leading-relaxed">
            We hold ourselves to a higher standard so every visit leaves you satisfied.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_CHOOSE.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="group p-7 rounded-3xl border border-neutral-100 hover:border-brand-blue/20 hover:shadow-soft hover:-translate-y-1 transition-all duration-400">
              <div className="w-14 h-14 rounded-2xl bg-brand-blue/8 text-brand-blue flex items-center justify-center mb-5 group-hover:bg-brand-blue group-hover:text-white group-hover:scale-110 transition-all duration-400">
                {ICONS[item.icon] ?? <BadgeCheck size={24} />}
              </div>
              <h3 className="font-bold text-neutral-900 text-base mb-2 group-hover:text-brand-blue transition-colors">{item.title}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
`);
console.log('WhyChooseUs done');
