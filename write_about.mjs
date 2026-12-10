import { writeFileSync } from 'fs';
const APP = '/Users/walex/norexglobal/src/app/(corporate)';

writeFileSync(APP + '/about/page.tsx', `import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion' // Will be used in client component
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { TIMELINE, WHY_CHOOSE } from '@/data/site-data'
import TimelineSection from '@/components/corporate/TimelineSection'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Norex Global Limited — our history, mission, vision, and core values as Nigeria\\'s premier diversified retail brand.',
}

const CORE_VALUES = [
  { title: 'Quality First', desc: 'We never compromise on the quality of products we offer.' },
  { title: 'Customer Focus', desc: 'Every decision we make centers on improving your experience.' },
  { title: 'Integrity', desc: 'Honest pricing, genuine products, transparent operations.' },
  { title: 'Innovation', desc: 'We continuously evolve to meet the changing needs of modern retail.' },
  { title: 'Community', desc: 'We are part of the communities we serve and take that responsibility seriously.' },
  { title: 'Excellence', desc: 'We set high standards and commit to meeting them every single day.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-brand-blue overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=1920&q=85"
            alt="Norex store" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/95 to-brand-blue/80" />
        </div>
        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <span className="section-label-orange mb-6">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Built on Trust. <br />
              <span className="text-brand-orange">Driven by Quality.</span>
            </h1>
            <p className="text-white/80 text-xl leading-relaxed mb-8">
              Norex Global Limited was founded with a simple yet powerful belief — that everyday retail
              should feel premium. That belief has shaped every product we stock, every store we open,
              and every customer interaction we have.
            </p>
            <Link href="/contact" className="btn-secondary">Get in Touch <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="p-8 rounded-3xl bg-brand-blue text-white">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-5 text-2xl">🎯</div>
              <h2 className="text-2xl font-black mb-4">Our Mission</h2>
              <p className="text-white/80 leading-relaxed">
                To provide every customer with a consistently premium retail experience — offering
                quality products at fair prices, backed by exceptional service and a welcoming
                environment across all our business divisions.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-brand-orange text-white">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-5 text-2xl">🌟</div>
              <h2 className="text-2xl font-black mb-4">Our Vision</h2>
              <p className="text-white/80 leading-relaxed">
                To become Nigeria&apos;s most trusted and admired diversified retail brand — a household
                name synonymous with quality, reliability, and an elevated shopping experience that
                serves communities across the country.
              </p>
            </div>
          </div>

          {/* Core values */}
          <div className="text-center mb-12">
            <span className="section-label mb-6">Core Values</span>
            <h2 className="text-display-md font-black text-neutral-900">What We Stand For</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((v, i) => (
              <div key={v.title} className="flex gap-4 p-5 rounded-2xl border border-neutral-100 hover:border-brand-blue/20 hover:shadow-soft transition-all">
                <CheckCircle2 className="text-brand-blue mt-0.5 flex-shrink-0" size={20} />
                <div>
                  <h3 className="font-bold text-neutral-900 mb-1">{v.title}</h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <TimelineSection />

      {/* CTA */}
      <section className="section-padding bg-neutral-50">
        <div className="section-container text-center">
          <h2 className="text-display-md font-black text-neutral-900 mb-5">
            Ready to Experience <span className="text-gradient-brand">Norex?</span>
          </h2>
          <p className="text-neutral-600 text-lg mb-8 max-w-xl mx-auto">
            Visit any of our stores today or explore our online shop for the full Norex experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-primary">Shop Online <ArrowRight size={16} /></Link>
            <Link href="/contact" className="btn-outline">Find a Store</Link>
          </div>
        </div>
      </section>
    </>
  )
}
`);
console.log('About page done');
