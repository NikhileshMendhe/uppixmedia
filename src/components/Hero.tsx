import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download, FileText } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteData'
import { EASE_EDITORIAL, TextMaskReveal } from './MotionPrimitives'

interface HeroProps {
  onOpenInquiry: (source?: string) => void
  onOpenProfilePdf: () => void
}

export function Hero({ onOpenInquiry, onOpenProfilePdf }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const visualY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const floatingCardY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] bg-[#0D0814] text-[#FAF8FC] pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20 flex flex-col justify-between overflow-x-clip grain-overlay"
    >
      {/* Subtle brand ambient radial glow behind hero visual */}
      <div className="pointer-events-none absolute inset-0 hero-ambient-glow" aria-hidden="true" />

      {/* Subtle architectural vertical grid hairlines */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 hidden lg:grid grid-cols-12"
        aria-hidden="true"
      >
        <div className="col-span-4 border-l border-[#FAF8FC]/[0.045]" />
        <div className="col-span-4 border-l border-[#FAF8FC]/[0.045]" />
        <div className="col-span-4 border-l border-r border-[#FAF8FC]/[0.045]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Editorial Typographic Column */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-start">
            {/* Small Top Label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-3 mb-7 sm:mb-9"
            >
              <span className="h-2 w-2 bg-brand-gradient" aria-hidden="true" />
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#B2A9BF]">
                Digital Marketing &amp; Creative Growth Agency
              </span>
            </motion.div>

            {/* Main H1 */}
            <h1 className="font-display font-extrabold text-[clamp(2.85rem,6.6vw,6.15rem)] leading-[0.98] tracking-[-0.04em] text-[#FAF8FC]">
              <TextMaskReveal immediate delay={0.05}>
                Your Brand
              </TextMaskReveal>
              <TextMaskReveal immediate delay={0.14}>
                Deserves{' '}
                <span className="text-brand-gradient">More</span>
              </TextMaskReveal>
              <TextMaskReveal immediate delay={0.22}>
                <span className="text-brand-gradient">Than Just</span>
              </TextMaskReveal>
              <TextMaskReveal immediate delay={0.3}>
                <span className="relative inline-block">
                  <span className="text-brand-gradient">Attention</span>
                  <span className="text-[#FAF8FC]">.</span>
                </span>
              </TextMaskReveal>
            </h1>

            {/* Supporting Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: EASE_EDITORIAL }}
              className="mt-8 max-w-[54ch] text-[16px] sm:text-[18px] leading-[1.65] text-[#B2A9BF]"
            >
              We help ambitious businesses build powerful digital identities, create engaging
              content, and turn attention into measurable business growth.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.54, ease: EASE_EDITORIAL }}
              className="mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 w-full sm:w-auto"
            >
              <button
                type="button"
                onClick={() => onOpenInquiry('Hero Primary CTA')}
                className="inline-flex items-center justify-center gap-2.5 bg-brand-gradient bg-brand-gradient-hover text-white px-7 py-4 text-[14px] font-semibold tracking-[0.01em] shadow-[0_12px_32px_-8px_rgba(217,30,159,0.52)] transition-all duration-300 cursor-pointer group"
              >
                <span>Let&apos;s Grow Your Brand</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenProfilePdf}
                className="inline-flex items-center justify-center gap-2.5 border border-[#D91E9F]/55 bg-[#150E20]/80 text-[#FAF8FC] px-6 py-4 text-[14px] font-semibold hover:border-[#F04DB8] hover:text-[#F04DB8] transition-all duration-300 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#F04DB8]" />
                <span>View Agency Profile</span>
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 text-[#B2A9BF] px-2 py-2 sm:py-4 text-[14px] font-medium hover:text-[#FAF8FC] transition-all duration-300 group"
              >
                <span>Explore Services</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Credibility Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.68, ease: EASE_EDITORIAL }}
              className="mt-10 pt-6 border-t border-[#FAF8FC]/12 w-full max-w-xl flex flex-wrap items-center justify-between gap-4"
            >
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#FAF8FC]/88">
                Strategy. Creativity. Performance.
              </p>
              <a
                href={SITE_CONFIG.agencyProfilePdf.url}
                download={SITE_CONFIG.agencyProfilePdf.fileName}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F04DB8] hover:text-[#FAF8FC] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF ({SITE_CONFIG.agencyProfilePdf.meta})</span>
              </a>
            </motion.div>
          </div>

          {/* Right Creative Architectural Visual Column */}
          <div className="lg:col-span-5 xl:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: EASE_EDITORIAL }}
              className="relative"
            >
              {/* Frame corner ticks */}
              <div
                className="pointer-events-none absolute -top-2.5 -left-2.5 w-6 h-6 border-t-2 border-l-2 border-[#D91E9F]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b border-r border-[#8B239E]/70"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden aspect-[4/5] sm:aspect-[4/4.6] bg-[#150E20] border border-[#FAF8FC]/12 shadow-[0_24px_64px_-24px_rgba(139,35,158,0.4)]">
                <motion.img
                  src={SITE_CONFIG.media.heroVisual}
                  alt="UppixMedia creative direction — layered architectural studio frames with royal violet to magenta edge glow"
                  style={{ y: visualY, scale: visualScale }}
                  className="w-full h-full object-cover"
                />
                {/* Subtle bottom dark scrim for label legibility */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0D0814]/90 via-[#0D0814]/35 to-transparent"
                  aria-hidden="true"
                />

                {/* Minimal Editorial Caption Inside Frame */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#F04DB8] font-semibold">
                      Creative Studio
                    </p>
                    <p className="mt-1 font-display text-sm sm:text-[15px] font-semibold text-[#FAF8FC]">
                      Social · Reels · Meta Ads · Brand
                    </p>
                  </div>
                  <span className="text-[11px] text-[#B2A9BF] tabular-nums">01 / 06</span>
                </div>
              </div>

              {/* Subtle Floating Positioning Strip (no clutter) */}
              <motion.div
                style={{ y: floatingCardY }}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.65, ease: EASE_EDITORIAL }}
                className="hidden sm:flex items-center gap-3.5 absolute sm:left-4 lg:-left-4 xl:-left-7 top-6 sm:top-8 lg:top-12 bg-[#150E20]/95 backdrop-blur-md border border-[#D91E9F]/35 px-4 py-3 shadow-xl"
              >
                <span className="h-2 w-2 bg-brand-gradient shrink-0" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#B2A9BF]">
                    Plans Starting From
                  </p>
                  <p className="font-display text-sm font-bold text-[#FAF8FC] tabular-nums">
                    ₹20,000+ / mo
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Anchor Indicator */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 mt-14 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#B2A9BF]">
        <span>{SITE_CONFIG.positioning}</span>
        <a
          href="#intro"
          className="hidden sm:inline-flex items-center gap-2 hover:text-[#F04DB8] transition-colors shrink-0"
        >
          <span>Scroll</span>
          <span className="inline-block w-8 h-px bg-current" />
        </a>
      </div>
    </section>
  )
}
