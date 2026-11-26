import FloatingBackground from '@/components/FloatingBackground'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import QuickFacts from '@/components/QuickFacts'
import About from '@/components/About'
import Services from '@/components/Services'
import Faq from '@/components/Faq'
import Contact from '@/components/Contact'
import Instagram from '@/components/Instagram'
import QRCodeSection from '@/components/QRCodeSection'
import Footer from '@/components/Footer'
import ServiceModal from '@/components/ServiceModal'

export default function Home() {
  return (
    <>
      <FloatingBackground />
      <Navbar />
      <main className="content-wrapper">
        <Hero />
        <QuickFacts />
        <About />
        <Services />
        <Faq />
        <Contact />
      </main>
      <QRCodeSection />
      <Instagram />
      <Footer />
      <ServiceModal />
    </>
  )
}
