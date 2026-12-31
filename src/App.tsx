import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { AgencyProfileSection } from './components/AgencyProfileSection'
import { TrustIntro } from './components/TrustIntro'
import { About } from './components/About'
import { Services } from './components/Services'
import { WhyChooseUs } from './components/WhyChooseUs'
import { Process } from './components/Process'
import { Portfolio } from './components/Portfolio'
import { Pricing } from './components/Pricing'
import { Testimonials } from './components/Testimonials'
import { FAQ } from './components/FAQ'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { InquiryModal } from './components/InquiryModal'
import { PdfPreviewModal } from './components/PdfPreviewModal'
import { getWhatsAppUrl } from './data/siteData'

export function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalContext, setModalContext] = useState('General Inquiry')
  const [pdfOpen, setPdfOpen] = useState(false)

  const handleOpenInquiry = (source = 'General Inquiry') => {
    setModalContext(source)
    setModalOpen(true)
  }

  const quickWaUrl = getWhatsAppUrl(
    'Hi UppixMedia! I would like to learn more about your digital marketing services starting from ₹20,000/month onwards.',
  )

  return (
    <div className="min-h-screen bg-[#0D0814] text-[#FAF8FC]">
      {/* Section 1: Navigation Bar */}
      <Navbar onOpenInquiry={handleOpenInquiry} />

      <main>
        {/* Section 2: Hero Section */}
        <Hero
          onOpenInquiry={handleOpenInquiry}
          onOpenProfilePdf={() => setPdfOpen(true)}
        />

        {/* Featured Right at Start: Client Agency Profile PDF & Track Record */}
        <AgencyProfileSection onOpenProfilePdf={() => setPdfOpen(true)} />

        {/* Section 3: Trust / Introduction + Marquee */}
        <TrustIntro />

        {/* Section 4: About UppixMedia */}
        <About />

        {/* Section 5: Our Services */}
        <Services onSelectService={(service) => handleOpenInquiry(`Service — ${service}`)} />

        {/* Section 6: Why Choose UppixMedia? */}
        <WhyChooseUs />

        {/* Section 7: Our Process */}
        <Process />

        {/* Section 8: Our Work / Portfolio */}
        <Portfolio onOpenInquiry={handleOpenInquiry} />

        {/* Section 9: Pricing (Starting ₹20,000+ / month) */}
        <Pricing onOpenInquiry={handleOpenInquiry} />

        {/* Section 10: Testimonials (Placeholders Only) */}
        <Testimonials />

        {/* Section 11: FAQ */}
        <FAQ />

        {/* Section 12: Final CTA + Working Contact Form */}
        <ContactSection />
      </main>

      {/* Section 13: Footer */}
      <Footer />

      {/* Quick Inquiry Slide-Over Drawer */}
      <InquiryModal
        open={modalOpen}
        contextLabel={modalContext}
        onClose={() => setModalOpen(false)}
      />

      {/* Agency Profile PDF Preview Modal */}
      <PdfPreviewModal open={pdfOpen} onClose={() => setPdfOpen(false)} />

      {/* Minimal Floating WhatsApp Action */}
      {quickWaUrl ? (
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with UppixMedia on WhatsApp"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-brand-gradient bg-brand-gradient-hover text-white border border-white/20 px-4 py-3 text-[12px] font-bold tracking-[0.04em] shadow-[0_12px_32px_-8px_rgba(217,30,159,0.65)] transition-all duration-300"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => handleOpenInquiry('WhatsApp Quick Inquiry')}
          aria-label="Open WhatsApp inquiry brief"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-[#0D0814] text-[#F04DB8] border border-[#D91E9F]/50 px-4 py-3 text-[12px] font-bold tracking-[0.04em] shadow-lg hover:bg-brand-gradient hover:text-white transition-all duration-300 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">Let&apos;s Talk</span>
        </button>
      )}
    </div>
  )
}

export default App
