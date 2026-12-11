'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ZoomIn, ArrowRight } from 'lucide-react'
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from '@/data/site-data'

export default function FeaturedGallery() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; width: number; height: number } | null>(null)

  const filtered = filter === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === filter)

  return (
    <section className="section-padding bg-white" aria-labelledby="gallery-heading">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label mb-6">Photo Gallery</span>
          <h2 id="gallery-heading" className="text-display-md font-black text-neutral-900 mb-5">
            A Glimpse Into <span className="text-gradient-brand">Our World</span>
          </h2>
          <p className="text-neutral-600 text-lg leading-relaxed">
            Step inside our stores and explore the premium retail spaces that define the Norex experience.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {GALLERY_CATEGORIES.map((cat) => (
            <button key={cat.value} onClick={() => setFilter(cat.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat.value ? 'bg-brand-blue text-white shadow-blue' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img, i) => {
            const isLandscape = img.width > img.height
            const isWide = filter === 'all' && isLandscape && (i === 0 || i === 3 || i === 7)
            return (
              <motion.div key={img.id} layout
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                  isWide ? 'sm:col-span-2 aspect-[16/9] lg:aspect-[2/1]' : isLandscape ? 'aspect-[16/10] sm:aspect-square' : 'aspect-[4/5] sm:aspect-square'
                }`}
                onClick={() => setLightbox({ src: img.src, alt: img.alt, width: img.width, height: img.height })}>
                <Image src={img.src} alt={img.alt} fill
                  sizes={isWide ? '(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 50vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw'}
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-50 group-hover:scale-100" size={28} />
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/gallery" className="btn-primary">View Full Gallery <ArrowRight size={16} /></Link>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}>
          <div className="relative max-w-4xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
            <Image src={lightbox.src} alt={lightbox.alt} width={lightbox.width} height={lightbox.height} sizes="90vw"
              className="object-contain rounded-xl max-h-[85vh] w-auto h-auto mx-auto" />
            <p className="text-center text-white/70 text-sm mt-3">{lightbox.alt}</p>
          </div>
          <button onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors text-xl font-bold"
            aria-label="Close lightbox">&#x2715;</button>
        </div>
      )}
    </section>
  )
}
