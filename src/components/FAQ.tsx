import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { FAQS } from '../data/siteData'
import { EASE_EDITORIAL, Reveal, SectionLabel } from './MotionPrimitives'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section
      id="faq"
      className="bg-[#0D0814] text-[#FAF8FC] py-24 sm:py-28 lg:py-36 border-t border-[#FAF8FC]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Title */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Reveal>
              <SectionLabel tone="dark">FAQ</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display font-extrabold text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.035em] text-[#FAF8FC]">
                Clear Answers Before We Begin.
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 text-[15px] leading-[1.68] text-[#B2A9BF] max-w-[36ch]">
                Everything you need to know about our services, plans starting from ₹20,000/month
                onwards, Meta Ads spend, and working with UppixMedia.
              </p>
            </Reveal>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-8 border-t border-[#FAF8FC]/15">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${idx}`
              const buttonId = `faq-button-${idx}`
              return (
                <Reveal key={item.question} delay={0.04 * idx} className="border-b border-[#FAF8FC]/15">
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(idx)}
                      className="w-full py-6 sm:py-7 flex items-start justify-between gap-6 text-left group cursor-pointer"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`text-[12px] font-bold tracking-[0.14em] tabular-nums shrink-0 transition-colors ${
                            isOpen ? 'text-[#F04DB8]' : 'text-[#B2A9BF]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-[18px] sm:text-[22px] font-semibold tracking-[-0.015em] leading-[1.3] transition-colors ${
                            isOpen
                              ? 'text-[#F04DB8]'
                              : 'text-[#FAF8FC] group-hover:text-[#F04DB8]'
                          }`}
                        >
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={`mt-1 inline-flex items-center justify-center w-9 h-9 border shrink-0 transition-all ${
                          isOpen
                            ? 'bg-brand-gradient border-transparent text-white'
                            : 'border-[#FAF8FC]/20 text-[#FAF8FC] group-hover:border-[#F04DB8] group-hover:text-[#F04DB8]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-9 sm:pl-12 pr-4 sm:pr-14 text-[15px] sm:text-[16px] leading-[1.7] text-[#B2A9BF] max-w-[65ch]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
