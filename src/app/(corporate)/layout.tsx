import Navbar from '@/components/corporate/Navbar'
import Footer from '@/components/corporate/Footer'

export default function CorporateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <main id="main-content" role="main">
        {children}
      </main>
      <Footer />
    </>
  )
}
