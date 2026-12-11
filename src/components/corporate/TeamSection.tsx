'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { TEAM_MEMBERS } from '@/data/site-data'

export default function TeamSection() {
  return (
    <section className="section-padding bg-white" aria-labelledby="team-heading">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-label mb-6">Leadership</span>
          <h2 id="team-heading" className="text-display-md font-black text-neutral-900 mb-4">
            Meet Our <span className="text-gradient-brand">Team</span>
          </h2>
          <p className="text-neutral-600 text-lg leading-relaxed">
            Meet the dedicated professionals behind our success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="group relative bg-white rounded-3xl p-8 border border-neutral-100 shadow-soft hover:shadow-large hover:border-brand-blue/20 hover:-translate-y-2 transition-all duration-500 text-center overflow-hidden"
            >
              <div className="relative w-36 h-36 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-brand-blue/10 group-hover:ring-brand-orange/30 transition-all duration-500 bg-neutral-50">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="144px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <h3 className="text-xl font-black text-neutral-900 mb-2 group-hover:text-brand-blue transition-colors">
                {member.name}
              </h3>

              <p className="inline-flex items-center px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
                {member.position}
              </p>

              {member.phone && (
                <div className="mt-4">
                  <a
                    href={`tel:${member.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-brand-blue transition-colors"
                  >
                    <Phone size={14} className="text-brand-orange flex-shrink-0" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue to-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
