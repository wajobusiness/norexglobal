import { writeFileSync, mkdirSync } from 'fs';

const APP = '/Users/walex/norexglobal/src/app/(corporate)';
const COMP = '/Users/walex/norexglobal/src/components/corporate';

// ── Divisions Page ──
writeFileSync(APP + '/divisions/page.tsx', `import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { DIVISIONS } from '@/data/site-data'

export const metadata: Metadata = {
  title: 'Our Business Divisions',
  description: 'Explore Norex Global Limited\\'s three retail divisions: Supermarket, Kitchen & Home Essentials, and Phone Accessories & Shisha Lounge.',
}

export default function DivisionsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-brand-blue overflow-hidden">
        <div className="absolute inset-0 bg-mesh-blue opacity-40" />
        <div className="section-container relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest border border-white/20 mb-6">
            What We Do
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
            Our Business <span className="text-brand-orange">Divisions</span>
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto leading-relaxed">
            Three independently outstanding businesses operating under the Norex promise of quality,
            value, and exceptional customer experience.
          </p>
        </div>
      </section>

      {/* Divisions */}
      {DIVISIONS.map((division, i) => (
        <section key={division.id} id={division.id}
          className={\`section-padding \${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50'}\`}
          aria-label={division.name}>
          <div className="section-container">
            <div className={\`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center \${i % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}\`}>
              {/* Image */}
              <div className={\`relative \${i % 2 !== 0 ? 'lg:col-start-2' : ''}\`}>
                <div className="relative h-[460px] rounded-3xl overflow-hidden shadow-large">
                  <Image src={division.image} alt={division.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm text-xs font-black text-neutral-800 uppercase tracking-wider">
                      Division 0{i + 1}
                    </span>
                  </div>
                </div>
                {/* Decorative accent */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-3xl opacity-10 -z-10"
                  style={{ background: division.color }} />
              </div>

              {/* Content */}
              <div className={i % 2 !== 0 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5"
                  style={{ background: division.color + '15', color: division.color }}>
                  {division.name}
                </span>
                <h2 className="text-display-md font-black text-neutral-900 mb-4 leading-tight">
                  {division.tagline}
                </h2>
                <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                  {division.description}
                </p>

                {/* Product features */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {division.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5 text-sm text-neutral-700">
                      <CheckCircle2 size={15} style={{ color: division.color }} className="flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/shop" className="btn-primary">
                    Shop This Division <ArrowRight size={16} />
                  </Link>
                  <Link href="/contact" className="btn-outline">Learn More</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section-padding bg-brand-blue">
        <div className="section-container text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5">
            Ready to Start <span className="text-brand-orange">Shopping?</span>
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Browse our complete product catalogue or visit us in store today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-secondary">Browse Online Store <ArrowRight size={16} /></Link>
            <Link href="/contact" className="btn-ghost">Find Our Store</Link>
          </div>
        </div>
      </section>
    </>
  )
}
`);

console.log('Divisions page done');
