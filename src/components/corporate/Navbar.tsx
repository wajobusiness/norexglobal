'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, ChevronDown, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, CONTACT_INFO } from '@/data/site-data'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isHome = pathname === '/'
  const isTransparent = isHome && !isScrolled

  return (
    <>
      <div className="bg-brand-blue text-white text-xs py-2 hidden md:block" aria-hidden="true">
        <div className="section-container flex items-center justify-between">
          <span className="opacity-80">Nigeria&apos;s Premium Retail Destination</span>
          <div className="flex items-center gap-3">
            {CONTACT_INFO.phone.map((p, idx) => (
              <span key={p} className="flex items-center gap-3">
                {idx > 0 && <span className="opacity-40">/</span>}
                <a href={`tel:${p.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
                  {idx === 0 && <Phone size={11} />} {p}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
      <header className={cn('fixed left-0 right-0 z-50 transition-all duration-500',
        isTransparent ? 'bg-transparent top-0 md:top-[32px]' : 'top-0 bg-white/95 backdrop-blur-xl shadow-soft border-b border-neutral-100'
      )} role="banner">
        <div className="section-container">
          <div className="flex items-center justify-between h-18">
            <Link href="/" className="flex items-center gap-3 group" aria-label="Norex Global Limited">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-blue">
                  <span className="text-white font-black text-lg leading-none">N</span>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-brand-orange border-2 border-white" />
              </div>
              <div className="hidden sm:block">
                <p className={cn('font-black text-base leading-tight tracking-tight transition-colors duration-300', isTransparent ? 'text-white' : 'text-neutral-900')}>NOREX</p>
                <p className={cn('text-xs font-medium leading-tight transition-colors duration-300', isTransparent ? 'text-white/70' : 'text-neutral-500')}>GLOBAL LIMITED</p>
              </div>
            </Link>
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}>
                  <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined}
                    className={cn('flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                      isTransparent ? 'text-white/90 hover:text-white hover:bg-white/10' : 'text-neutral-700 hover:text-brand-blue hover:bg-brand-blue/5',
                      pathname === item.href && (isTransparent ? 'text-white bg-white/15' : 'text-brand-blue bg-brand-blue/8 font-semibold')
                    )}>
                    {item.label}
                    {item.children && <ChevronDown size={14} className={cn('transition-transform duration-200', activeDropdown === item.label && 'rotate-180')} />}
                  </Link>
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-large border border-neutral-100 overflow-hidden">
                        <div className="p-2">
                          {item.children.map((child) => (
                            <Link key={child.label} href={child.href}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-neutral-700 hover:text-brand-blue hover:bg-brand-blue/5 transition-all group">
                              <span className="w-2 h-2 rounded-full bg-brand-orange group-hover:scale-125 transition-transform flex-shrink-0" />
                              {child.label}
                            </Link>
                          ))}
                        </div>
                        <div className="px-4 py-3 bg-brand-blue/4 border-t border-neutral-100">
                          <Link href="/divisions" className="text-xs text-brand-blue font-semibold hover:underline">View All Divisions →</Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <Link
                href="/shop"
                className={cn(
                  'hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105',
                  isTransparent ? 'bg-white text-brand-blue hover:bg-white/90' : 'bg-brand-blue text-white hover:bg-brand-blue-dark hover:shadow-blue'
                )}
              >
                <ShoppingBag size={15} /> Shop Now
              </Link>
              <button
                className={cn(
                  'lg:hidden p-2 rounded-xl transition-colors duration-200',
                  isTransparent ? 'text-white hover:bg-white/10' : 'text-neutral-700 hover:bg-neutral-100'
                )}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 lg:hidden overflow-y-auto shadow-large"
            >
              <div className="flex items-center justify-between p-6 border-b border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-blue flex items-center justify-center">
                    <span className="text-white font-black text-base">N</span>
                  </div>
                  <div>
                    <p className="font-black text-sm text-neutral-900">NOREX</p>
                    <p className="text-xs text-neutral-500">GLOBAL LIMITED</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-xl hover:bg-neutral-100 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} className="text-neutral-600" />
                </button>
              </div>

              <nav className="p-4" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all mb-1',
                        pathname === item.href
                          ? 'bg-brand-blue text-white'
                          : 'text-neutral-700 hover:text-brand-blue hover:bg-brand-blue/5'
                      )}
                    >
                      {item.label}
                      {item.children && <ChevronDown size={14} />}
                    </Link>
                    {item.children && (
                      <div className="ml-4 mb-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs text-neutral-600 hover:text-brand-blue hover:bg-brand-blue/5 transition-all"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange flex-shrink-0" />
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>

              <div className="p-4 border-t border-neutral-100 space-y-3">
                <Link href="/shop" className="btn-primary w-full justify-center">
                  <ShoppingBag size={16} />
                  Shop Now
                </Link>
                <Link href="/contact" className="btn-outline w-full justify-center">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

