import { appendFileSync } from 'fs';
const path = '/Users/walex/norexglobal/src/app/(corporate)/contact/page.tsx';

appendFileSync(path, `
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
                            className={\`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors \${errors.name ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}\`} />
                          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="block text-sm font-semibold text-neutral-700 mb-1.5">Email *</label>
                          <input id="contact-email" type="email" placeholder="your@email.com" {...register('email')}
                            className={\`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors \${errors.email ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}\`} />
                          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="contact-phone" className="block text-sm font-semibold text-neutral-700 mb-1.5">Phone</label>
                          <input id="contact-phone" type="tel" placeholder="+234 801 234 5678" {...register('phone')}
                            className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-blue text-sm outline-none transition-colors" />
                        </div>
                        <div>
                          <label htmlFor="contact-subject" className="block text-sm font-semibold text-neutral-700 mb-1.5">Subject *</label>
                          <input id="contact-subject" type="text" placeholder="How can we help?" {...register('subject')}
                            className={\`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors \${errors.subject ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}\`} />
                          {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-message" className="block text-sm font-semibold text-neutral-700 mb-1.5">Message *</label>
                        <textarea id="contact-message" rows={5} placeholder="Tell us more..." {...register('message')}
                          className={\`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors resize-none \${errors.message ? 'border-red-400 bg-red-50' : 'border-neutral-200 focus:border-brand-blue'}\`} />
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
`);
console.log('Contact part 2 done');
