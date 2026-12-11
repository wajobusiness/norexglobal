import type { Metadata } from 'next'
import Hero from '@/components/corporate/Hero'
import CompanyOverview from '@/components/corporate/CompanyOverview'
import DivisionsGrid from '@/components/corporate/DivisionsGrid'
import WhyChooseUs from '@/components/corporate/WhyChooseUs'
import FeaturedGallery from '@/components/corporate/FeaturedGallery'
import Testimonials from '@/components/corporate/Testimonials'
import CTA from '@/components/corporate/CTA'

export const metadata: Metadata = {
  title: 'Norex Global Limited — One Brand. Multiple Retail Experiences.',
  description:
    'Norex Global Limited is Nigeria\'s premier diversified retail brand. Shop groceries, kitchen essentials, and lifestyle products across three world-class divisions.',
  alternates: {
    canonical: 'https://norex-global.com',
  },
}

export default function HomePage() {
  return (
    <>
      {/* Skip navigation for accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-brand-blue focus:text-white focus:rounded-xl focus:font-semibold">
        Skip to main content
      </a>

      <Hero />
      <CompanyOverview />
      <DivisionsGrid />
      <WhyChooseUs />
      <FeaturedGallery />
      <Testimonials />
      <CTA />
    </>
  )
}
