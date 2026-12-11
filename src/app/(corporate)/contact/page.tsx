'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ExternalLink } from 'lucide-react'
import { CONTACT_INFO } from '@/data/site-data'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})
type FormData = z.infer<typeof schema>

const INFO_ITEMS = [
  { icon: MapPin, label: 'Visit Us', key: 'address' as const },
  { icon: Phone, label: 'Call Us', key: 'phone' as const },
  { icon: Mail, label: 'Email Us', key: 'email' as const },
  { icon: Clock, label: 'Opening Hours', key: 'hours' as const },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200))
    console.log('Contact:', data)
    setSubmitted(true)
    reset()
  }

  const getInfoValue = (key: string) => {
    if (key === 'address') return CONTACT_INFO.address
    if (key === 'phone') return CONTACT_INFO.phone.join(' / ')
    if (key === 'email') return CONTACT_INFO.email
    if (key === 'hours') return CONTACT_INFO.hours.weekdays + '\n' + CONTACT_INFO.hours.weekends
    return ''
  }

  return (
    <>
      <section className="relative pt-32 pb-20 bg-brand-blue overflow-hidden">
        <div className="absolute inset-0 bg-mesh-blue opacity-40" />
        <div className="section-container relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest border border-white/20 mb-6">Get In Touch</span>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
            Contact <span className="text-brand-orange">Us</span>
          </h1>
          <p className="text-white/80 text-xl max-w-2xl mx-auto leading-relaxed">
            Have a question or need directions? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-2 space-y-5">
              <div>
                <h2 className="text-2xl font-black text-neutral-900 mb-2">Our Details</h2>
                <p className="text-neutral-600 text-sm">We are always happy to help.</p>
              </div>
              {INFO_ITEMS.map((item) => (
                <div key={item.label} className="flex gap-4 p-5 rounded-2xl bg-neutral-50 border border-neutral-100">
                  <div className="w-11 h-11 rounded-xl bg-brand-blue/8 text-brand-blue flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">{item.label}</p>
                    {item.key === 'phone' ? (
                      <div className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-medium text-neutral-800">
                        {CONTACT_INFO.phone.map((p, idx) => (
                          <span key={p} className="inline-flex items-center gap-2">
                            {idx > 0 && <span className="text-neutral-300">/</span>}
                            <a href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-brand-blue transition-colors">{p}</a>
                          </span>
                        ))}
                      </div>
                    ) : item.key === 'email' ? (
                      <div className="flex flex-col gap-1 text-sm font-medium text-neutral-800">
                        {(CONTACT_INFO.emails ?? [CONTACT_INFO.email]).map((em) => (
                          <a key={em} href={`mailto:${em}`} className="hover:text-brand-blue transition-colors">{em}</a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm font-medium text-neutral-800 whitespace-pre-line">{getInfoValue(item.key)}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-50">
                <div className="h-52">
                  <iframe src={`https://maps.google.com/maps?q=${encodeURIComponent(`NOREX GLOBAL SERVICES LTD, ${CONTACT_INFO.address}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                    title="Norex Global Location" referrerPolicy="no-referrer-when-downgrade" />
                </div>
                <a href={CONTACT_INFO.googleBusinessUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 text-xs font-semibold text-brand-blue hover:bg-brand-blue/5 transition-colors border-t border-neutral-200">
                  <span>View NOREX GLOBAL SERVICES LTD on Google</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl border border-neutral-100 shadow-soft p-8 md:p-10">
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="text-green-600" size={32} />
                    </div>
                    <h3 className="text-2xl font-black text-neutral-900 mb-3">Message Sent!</h3>
                    <p className="text-neutral-600 mb-6">Our team will get back to you within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary">Send Another</button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-2xl font-black text-neutral-900 mb-2">Send a Message</h2>
                    <p className="text-neutral-600 text-sm mb-8">Fill in the form and we&apos;ll respond shortly.</p>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="contact-name" className="block text-sm font-semibold text-neutral-700 mb-1.5">Full Name *</label>
                          <input id="contact-name" type="text" placeholder="Your full name" {...register('name')}
                            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${errors.name ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}`} />
                          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="block text-sm font-semibold text-neutral-700 mb-1.5">Email *</label>
                          <input id="contact-email" type="email" placeholder="your@email.com" {...register('email')}
                            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${errors.email ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}`} />
                          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="contact-phone" className="block text-sm font-semibold text-neutral-700 mb-1.5">Phone</label>
                          <input id="contact-phone" type="tel" placeholder="+234 805 826 0113" {...register('phone')}
                            className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-blue text-sm outline-none transition-colors" />
                        </div>
                        <div>
                          <label htmlFor="contact-subject" className="block text-sm font-semibold text-neutral-700 mb-1.5">Subject *</label>
                          <input id="contact-subject" type="text" placeholder="How can we help?" {...register('subject')}
                            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${errors.subject ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}`} />
                          {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-message" className="block text-sm font-semibold text-neutral-700 mb-1.5">Message *</label>
                        <textarea id="contact-message" rows={5} placeholder="Tell us more..." {...register('message')}
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors resize-none ${errors.message ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}`} />
                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                      </div>
                      <button type="submit" disabled={isSubmitting}
                        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
                        {isSubmitting
                          ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
                          : <><Send size={16} />Send Message</>}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
