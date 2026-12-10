import { writeFileSync } from 'fs';
const C = '/Users/walex/norexglobal/src/components/corporate';

// ── CompanyOverview.tsx ──
writeFileSync(C + '/CompanyOverview.tsx', `'use client'
import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { STATS } from '@/data/site-data'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = duration / value
    const timer = setInterval(() => {
      start += Math.ceil(value / 60)
      if (start >= value) { setCount(value); clearInterval(timer) }
      else setCount(start)
    }, step)
    return () => clearInterval(timer)
  }, [inView, value])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }

export default function CompanyOverview() {
  return (
    <section className="section-padding bg-white" aria-labelledby="company-heading">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}>
            <motion.div variants={fadeUp}>
              <span className="section-label mb-6">About Norex Global</span>
            </motion.div>
            <motion.h2 variants={fadeUp} id="company-heading"
              className="text-display-md font-black text-neutral-900 mb-6 leading-tight">
              A Diversified Retail Brand Built on{' '}
              <span className="text-gradient-brand">Trust & Quality</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-neutral-600 text-lg leading-relaxed mb-6">
              Norex Global Limited is more than a retail company — we are a carefully curated
              ecosystem of premium shopping experiences, all operating under one trusted brand.
              From your morning groceries to your kitchen upgrade and your latest gadget, we
              are your one-stop retail destination.
            </motion.p>
            <motion.p variants={fadeUp} className="text-neutral-600 leading-relaxed mb-8">
              Founded with the belief that quality retail should be accessible, welcoming, and
              consistent, we have grown to serve thousands of customers across our three
              business divisions. Every product we stock, every store we operate, and every
              customer interaction reflects our commitment to excellence.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <a href="/about" className="btn-primary">Our Story</a>
              <a href="/divisions" className="btn-outline">Explore Divisions</a>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {STATS.map((stat, i) => (
              <motion.div key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                className="relative bg-white rounded-3xl p-7 border border-neutral-100 shadow-soft hover:shadow-medium hover:-translate-y-1 transition-all duration-500 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/3 via-transparent to-brand-orange/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <p className="text-4xl font-black text-brand-blue mb-1 tabular-nums">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="font-bold text-neutral-900 text-sm mb-2">{stat.label}</p>
                  <p className="text-neutral-500 text-xs leading-relaxed">{stat.description}</p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-blue to-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
`);
console.log('CompanyOverview done');
