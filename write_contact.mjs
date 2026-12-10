import { writeFileSync } from 'fs';
const APP = '/Users/walex/norexglobal/src/app/(corporate)';

// Part 1 of contact page
writeFileSync(APP + '/contact/page.tsx', `'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'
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
  { icon: MapPin, label: 'Visit Us', key: 'address' as const, href: undefined },
  { icon: Phone, label: 'Call Us', key: 'phone' as const, href: 'tel:+2348012345678' },
  { icon: Mail, label: 'Email Us', key: 'email' as const, href: 'mailto:hello@norexglobal.com' },
  { icon: Clock, label: 'Opening Hours', key: 'hours' as const, href: undefined },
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
    if (key === 'hours') return CONTACT_INFO.hours.weekdays + '\\n' + CONTACT_INFO.hours.weekends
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
                    {item.href ? (
                      <a href={item.href} className="text-sm font-medium text-neutral-800 hover:text-brand-blue transition-colors">{getInfoValue(item.key)}</a>
                    ) : (
                      <p className="text-sm font-medium text-neutral-800 whitespace-pre-line">{getInfoValue(item.key)}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="rounded-2xl overflow-hidden h-52 border border-neutral-200">
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3964.726!2d3.4698!3d6.4344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sng!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  title="Norex Global Location" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
`);
console.log('Contact part 1 done');
