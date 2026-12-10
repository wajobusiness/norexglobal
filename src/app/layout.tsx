import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://norexglobal.com'),
  title: {
    default: 'Norex Global Limited — Premium Retail Experiences',
    template: '%s | Norex Global Limited',
  },
  description:
    'Norex Global Limited is a diversified retail company operating a premium supermarket, kitchen & home essentials store, and a phone accessories & lifestyle lounge under one brand.',
  keywords: [
    'Norex Global',
    'supermarket Nigeria',
    'kitchen essentials',
    'phone accessories',
    'shisha lounge',
    'retail store Nigeria',
    'premium shopping',
  ],
  authors: [{ name: 'Norex Global Limited' }],
  creator: 'Norex Global Limited',
  publisher: 'Norex Global Limited',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://norexglobal.com',
    siteName: 'Norex Global Limited',
    title: 'Norex Global Limited — One Brand. Multiple Retail Experiences.',
    description:
      'Shop groceries, kitchen essentials, phone accessories and more at Norex Global Limited — Nigeria\'s premium retail destination.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Norex Global Limited',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Norex Global Limited',
    description: 'One Brand. Multiple Retail Experiences.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} font-sans antialiased bg-white text-neutral-900`}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}
