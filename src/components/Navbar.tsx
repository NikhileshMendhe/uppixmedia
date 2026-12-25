import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/siteData'
import { BrandLogo } from './BrandLogo'
import { EASE_EDITORIAL } from './MotionPrimitives'

interface NavbarProps {
  onOpenInquiry: (source?: string) => void
}

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean) as Element[]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )
    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleMobileNav = (href: string) => {
    setMobileOpen(false)
    setTimeout(() => {
      const target = document.querySelector(href)
      target?.scrollIntoView({ behavior: 'smooth' })
    }, 120)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D0814]/88 backdrop-blur-xl border-b border-[#FAF8FC]/10 py-3.5'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          {/* Left: Logo */}
          <a
            href="#home"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04DB8]"
            aria-label="UppixMedia Home"
          >
            <BrandLogo variant="dark" />
          </a>

          {/* Center / Right Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-active={activeSection === item.href}
                className={`editorial-link text-[13px] font-medium tracking-[0.02em] transition-colors duration-300 ${
                  activeSection === item.href
                    ? 'text-[#FAF8FC]'
                    : 'text-[#B2A9BF] hover:text-[#FAF8FC]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Brand Gradient CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry('Navbar CTA')}
              className="hidden sm:inline-flex items-center gap-2 bg-brand-gradient bg-brand-gradient-hover text-white px-5 py-2.5 text-[13px] font-semibold tracking-[0.01em] shadow-[0_6px_24px_-6px_rgba(217,30,159,0.5)] transition-all duration-300 cursor-pointer group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#FAF8FC]/20 text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-40 bg-[#0D0814] pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col border-t border-[#FAF8FC]/12" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.href}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + idx * 0.04, duration: 0.45, ease: EASE_EDITORIAL }}
                  onClick={() => handleMobileNav(item.href)}
                  className="flex items-center justify-between py-5 border-b border-[#FAF8FC]/12 text-left group cursor-pointer"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-[11px] font-medium text-[#B2A9BF] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-3xl font-bold text-[#FAF8FC] group-hover:text-[#F04DB8] transition-colors">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#B2A9BF] group-hover:text-[#F04DB8] transition-colors" />
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.45, ease: EASE_EDITORIAL }}
              className="mt-10 space-y-5"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenInquiry('Mobile Menu CTA')
                }}
                className="w-full inline-flex items-center justify-between bg-brand-gradient text-white px-6 py-4 text-sm font-semibold cursor-pointer"
              >
                <span>Let&apos;s Talk — Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-[#B2A9BF] tracking-[0.1em]">
                Gadge Nagar, Amravati · +91 7385616376
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
