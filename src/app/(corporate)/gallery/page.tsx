'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from '@/data/site-data'

export default function GalleryPage() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; width: number; height: number } | null>(null)

  const filtered = filter === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === filter)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-brand-blue overflow-hidden">
        <div className="absolute inset-0 bg-mesh-blue opacity-40" />
        <div className="section-container relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest border border-white/20 mb-6">
            Photo Gallery
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
            Our <span className="text-brand-orange">Gallery</span>
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto leading-relaxed">
            Step inside our stores and explore the premium retail spaces that define the Norex experience.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-white">
        <div className="section-container">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {GALLERY_CATEGORIES.map((cat) => (
              <button key={cat.value} onClick={() => setFilter(cat.value)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat.value ? 'bg-brand-blue text-white shadow-blue' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <motion.div layout className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div key={img.id} layout
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.03 }}
                  className="group relative break-inside-avoid overflow-hidden rounded-2xl cursor-pointer"
                  style={{ aspectRatio: img.height > img.width ? '3/4' : '16/10' }}
                  onClick={() => setLightbox({ src: img.src, alt: img.alt, width: img.width, height: img.height })}>
                  <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={28} />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-xs font-medium capitalize">{img.category.replace('-', ' ')}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-neutral-400">No images in this category yet.</div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="relative max-w-5xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}>
              <Image src={lightbox.src} alt={lightbox.alt} width={lightbox.width} height={lightbox.height} sizes="90vw"
                className="object-contain rounded-2xl max-h-[85vh] w-auto h-auto mx-auto" />
              <p className="text-center text-white/60 text-sm mt-4 capitalize">{lightbox.alt}</p>
            </motion.div>
            <button onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
              aria-label="Close lightbox">
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
