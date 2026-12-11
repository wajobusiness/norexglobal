'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight, Phone } from 'lucide-react'
import { CONTACT_INFO } from '@/data/site-data'

export default function CTA() {
  return (
    <section className="relative min-h-[520px] md:min-h-[580px] flex items-center py-16 md:py-20 overflow-hidden" aria-label="Call to action">
      <div className="absolute inset-0">
        <Image src="/images/store/norex-supermarket-front-wide.jpg"
          alt="Norex Global store" fill sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/95 via-brand-blue/80 to-brand-blue/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>
      <div className="relative z-10 w-full">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <span className="section-label-orange mb-6">Come Visit Us</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Visit Any of Our <span className="text-brand-orange">Stores</span> Today
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-10">
              Experience the Norex difference in person. Our stores are designed to make
              shopping a pleasure — welcoming spaces, helpful staff, and everything you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`} target="_blank" rel="noopener noreferrer"
                className="btn-secondary group">
                <MapPin size={16} />
                Get Directions
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link href="/contact" className="btn-ghost">
                <Phone size={16} />
                Contact Us
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div className="text-white">
                <p className="text-sm text-white/60 mb-0.5">Opening Hours</p>
                <p className="font-semibold text-sm">Mon–Fri: 8AM – 9PM</p>
                <p className="font-semibold text-sm">Sat–Sun: 9AM – 8PM</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-white">
                <p className="text-sm text-white/60 mb-0.5">Our Address</p>
                <p className="font-semibold text-sm max-w-xs">{CONTACT_INFO.address}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
