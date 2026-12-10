import { writeFileSync } from 'fs';

const shop = `import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ShoppingCart, Star } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Shop Online',
  description: 'Browse quality products across all Norex divisions.',
}

const PRODUCTS = [
  { id: '1', name: 'Premium Basmati Rice 5kg', price: 4500, comparePrice: 5200, img: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9d44a?w=400&q=80', cat: 'Supermarket', rating: 4.8, rev: 124 },
  { id: '2', name: 'Non-Stick Frying Pan Set', price: 12000, comparePrice: 15000, img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80', cat: 'Kitchen', rating: 4.9, rev: 86 },
  { id: '3', name: 'Wireless Earbuds Pro', price: 15000, comparePrice: 18000, img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80', cat: 'Lifestyle', rating: 4.7, rev: 203 },
  { id: '4', name: 'Premium Shisha Set', price: 25000, comparePrice: 30000, img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80', cat: 'Lifestyle', rating: 4.6, rev: 67 },
  { id: '5', name: 'Ceramic Dinner Set', price: 8500, comparePrice: 11000, img: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=400&q=80', cat: 'Kitchen', rating: 4.8, rev: 142 },
  { id: '6', name: 'Power Bank 20000mAh', price: 9500, comparePrice: 12000, img: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&q=80', cat: 'Lifestyle', rating: 4.5, rev: 311 },
]

export default function ShopPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-brand-blue overflow-hidden">
        <div className="absolute inset-0 bg-mesh-blue opacity-30" />
        <div className="section-container relative z-10">
          <span className="inline-flex px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest border border-white/20 mb-6">Online Store</span>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-5">
            Shop <span className="text-brand-orange">Premium</span> Products
          </h1>
          <p className="text-white/80 text-lg mb-8">Browse our curated selection across all three Norex divisions. Delivered to your door.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="bg-brand-blue/4 border border-brand-blue/15 rounded-3xl p-10 text-center mb-12">
            <div className="text-5xl mb-4">&#x1F6D2;</div>
            <h2 className="text-2xl font-black text-neutral-900 mb-3">Full E-Commerce Experience Coming Soon</h2>
            <p className="text-neutral-600 max-w-md mx-auto mb-6">We are building a complete online store with cart, checkout, and delivery. For now, visit our stores or contact us.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/divisions" className="btn-primary">View Divisions <ArrowRight size={16} /></Link>
              <Link href="/contact" className="btn-outline">Contact Us</Link>
            </div>
          </div>

          <h2 className="text-2xl font-black text-neutral-900 mb-6">Featured Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {PRODUCTS.map((p) => {
              const disc = Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100)
              return (
                <article key={p.id} className="group bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-soft hover:shadow-large hover:-translate-y-2 transition-all duration-500">
                  <div className="relative h-44 overflow-hidden bg-neutral-50">
                    <Image src={p.img} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-brand-orange text-white text-xs font-bold rounded-full">{disc}% OFF</span>
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-brand-blue bg-brand-blue/8 px-2 py-1 rounded-full">{p.cat}</span>
                    <h3 className="font-bold text-neutral-900 text-sm mt-2 mb-1 line-clamp-2">{p.name}</h3>
                    <div className="flex items-center gap-1 mb-2">
                      <Star size={11} className="text-brand-orange fill-brand-orange" />
                      <span className="text-xs font-semibold text-neutral-700">{p.rating}</span>
                      <span className="text-xs text-neutral-400">({p.rev})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-base font-black text-brand-blue">&#x20A6;{p.price.toLocaleString()}</span>
                        <span className="text-xs text-neutral-400 line-through ml-1">&#x20A6;{p.comparePrice.toLocaleString()}</span>
                      </div>
                      <button className="p-2 rounded-xl bg-brand-blue text-white hover:scale-110 transition-all" aria-label="Add to cart">
                        <ShoppingCart size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
`;

writeFileSync('/Users/walex/norexglobal/src/app/(store)/shop/page.tsx', shop);
console.log('Shop page done');
