import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { PRICING_PLAN, getWhatsAppUrl } from '../data/siteData'
import { Reveal, SectionLabel } from './MotionPrimitives'

interface PricingProps {
  onOpenInquiry: (source?: string) => void
}

export function Pricing({ onOpenInquiry }: PricingProps) {
  const waHref = getWhatsAppUrl(
    'Hi UppixMedia! I am interested in the UppixMedia Digital Growth Plan (starting from ₹20,000/month onwards). Let’s discuss how we can get started.',
  )

  return (
    <section
      id="pricing"
      className="bg-[#0D0814] text-[#FAF8FC] py-24 sm:py-28 lg:py-36 border-t border-[#FAF8FC]/10 grain-overlay"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-20">
          <Reveal>
            <SectionLabel tone="dark">Starting Plans</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display font-extrabold text-[clamp(2.25rem,5vw,4.35rem)] leading-[1.03] tracking-[-0.035em] text-[#FAF8FC]">
              Everything Your Brand Needs. Starting at ₹20,000.
            </h2>
          </Reveal>
        </div>

        {/* Dominant Single Flagship Pricing Card */}
        <Reveal delay={0.14}>
          <div className="relative max-w-[1160px] mx-auto bg-[#150E20] border border-[#FAF8FC]/16 overflow-hidden shadow-[0_30px_80px_-30px_rgba(139,35,158,0.42)]">
            {/* Crisp UppixMedia gradient architectural top rule */}
            <div className="h-[4px] w-full bg-brand-gradient" aria-hidden="true" />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Price & CTA Column */}
              <div className="lg:col-span-5 p-8 sm:p-11 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#FAF8FC]/12 bg-[#110B1A]">
                <div>
                  <div className="inline-flex items-center gap-2.5 bg-[#D91E9F]/12 border border-[#D91E9F]/40 px-3.5 py-1.5 mb-7">
                    <span className="h-1.5 w-1.5 bg-[#F04DB8]" aria-hidden="true" />
                    <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8]">
                      All-In-One Growth Retainer
                    </span>
                  </div>

                  <h3 className="font-display text-[22px] sm:text-[26px] font-extrabold tracking-[-0.02em] uppercase text-[#FAF8FC] leading-[1.15]">
                    {PRICING_PLAN.name}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.65] text-[#B2A9BF]">
                    {PRICING_PLAN.description}
                  </p>

                  {/* Dominant Price Block */}
                  <div className="mt-9 pt-8 border-t border-[#FAF8FC]/12">
                    <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8] mb-2">
                      {PRICING_PLAN.priceLabel}
                    </p>
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="font-display text-[clamp(2.9rem,5vw,4.4rem)] font-extrabold leading-none tracking-[-0.04em] text-brand-gradient tabular-nums">
                        {PRICING_PLAN.price}
                        <span>+</span>
                      </span>
                      <span className="text-[12px] sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FAF8FC]/85">
                        {PRICING_PLAN.period}
                      </span>
                    </div>
                    <p className="mt-3 text-[13px] leading-[1.55] text-[#B2A9BF]">
                      {PRICING_PLAN.note}
                    </p>
                  </div>
                </div>

                {/* Primary & WhatsApp CTAs */}
                <div className="mt-10 space-y-3">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('Digital Growth Plan — Starting ₹20,000/month')}
                    className="w-full inline-flex items-center justify-between bg-brand-gradient bg-brand-gradient-hover text-white px-6 py-4 text-[14px] font-bold tracking-[0.01em] shadow-[0_12px_30px_-8px_rgba(217,30,159,0.55)] transition-all duration-300 cursor-pointer group"
                  >
                    <span>Get Started With UppixMedia</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  {waHref ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 border border-[#FAF8FC]/20 text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] px-6 py-3.5 text-[13px] font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenInquiry('WhatsApp Inquiry — Digital Growth Plan')}
                      className="w-full inline-flex items-center justify-center gap-2 border border-[#FAF8FC]/20 text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] px-6 py-3.5 text-[13px] font-medium transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Inquiry via WhatsApp</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right Inclusions Column */}
              <div className="lg:col-span-7 p-8 sm:p-11 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#FAF8FC]/12 mb-7">
                    <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FAF8FC]">
                      What&apos;s Included
                    </p>
                    <span className="text-[11px] tracking-[0.16em] uppercase text-[#B2A9BF] tabular-nums">
                      12 Core Pillars
                    </span>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {PRICING_PLAN.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 bg-[#D91E9F]/15 border border-[#D91E9F]/50 text-[#F04DB8] shrink-0">
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </span>
                        <span className="text-[14px] sm:text-[15px] leading-[1.45] text-[#FAF8FC]/92">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Transparent Scope Note */}
                <div className="mt-10 pt-6 border-t border-[#FAF8FC]/12">
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B2A9BF] mb-2">
                    Transparent Scope Note
                  </p>
                  <p className="text-[13px] leading-[1.68] text-[#B2A9BF]">
                    {PRICING_PLAN.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
