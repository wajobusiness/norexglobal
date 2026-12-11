'use client'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, ExternalLink } from 'lucide-react'
import { CONTACT_INFO, DIVISIONS, NAV_ITEMS } from '@/data/site-data'

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white" role="contentinfo">
      <div className="section-container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center">
                <span className="text-white font-black text-lg">N</span>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-brand-orange border-2 border-neutral-950" />
              </div>
              <div>
                <p className="font-black text-sm">NOREX</p>
                <p className="text-xs text-neutral-400">GLOBAL LIMITED</p>
              </div>
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Nigeria&apos;s premier diversified retail brand. Quality products, honest prices,
              and an exceptional shopping experience across three business divisions.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-neutral-400 hover:bg-brand-blue hover:text-white transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-xs uppercase tracking-widest text-neutral-300 mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-neutral-400 text-sm hover:text-white hover:pl-1 transition-all">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-xs uppercase tracking-widest text-neutral-300 mb-5">Our Businesses</h3>
            <ul className="space-y-2.5">
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <Link href={d.href} className="text-neutral-400 text-sm hover:text-white hover:pl-1 transition-all">{d.name}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs text-white mb-3">Get updates on deals and new arrivals.</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email" aria-label="Newsletter email"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs placeholder:text-neutral-500 focus:outline-none focus:border-brand-orange" />
                <button type="submit" className="px-3 py-2 rounded-lg bg-brand-orange text-white text-xs font-semibold hover:bg-brand-orange-dark transition-colors">Join</button>
              </form>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-xs uppercase tracking-widest text-neutral-300 mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <MapPin size={15} className="text-brand-orange mt-0.5 flex-shrink-0" />
                <div>
                  <span>{CONTACT_INFO.address}</span>
                  <a href={CONTACT_INFO.googleBusinessUrl} target="_blank" rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange hover:text-white transition-colors">
                    Find us on Google <ExternalLink size={11} />
                  </a>
                </div>
              </li>
              {CONTACT_INFO.phone.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s+/g, '')}`} className="flex items-center gap-3 text-sm text-neutral-400 hover:text-white transition-colors">
                    <Phone size={15} className="text-brand-orange flex-shrink-0" />{p}
                  </a>
                </li>
              ))}
              {(CONTACT_INFO.emails ?? [CONTACT_INFO.email]).map((em) => (
                <li key={em}>
                  <a href={`mailto:${em}`} className="flex items-center gap-3 text-sm text-neutral-400 hover:text-white transition-colors">
                    <Mail size={15} className="text-brand-orange flex-shrink-0" />{em}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <Clock size={15} className="text-brand-orange mt-0.5 flex-shrink-0" />
                <div>
                  <p>{CONTACT_INFO.hours.weekdays}</p>
                  <p>{CONTACT_INFO.hours.weekends}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="section-container py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-neutral-500 text-xs">&copy; {new Date().getFullYear()} Norex Global Limited. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="text-neutral-500 text-xs hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-neutral-500 text-xs hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
