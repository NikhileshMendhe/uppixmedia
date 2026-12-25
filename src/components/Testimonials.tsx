import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { TESTIMONIAL_SLOTS } from '../data/siteData'
import { EASE_EDITORIAL, Reveal, SectionLabel } from './MotionPrimitives'

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = TESTIMONIAL_SLOTS[activeIndex]

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIAL_SLOTS.length) % TESTIMONIAL_SLOTS.length)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length)
  }

  return (
    <section className="bg-[#FAF8FC] text-[#140B21] py-24 sm:py-28 lg:py-36 border-t border-[#3B0A75]/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#3B0A75]/12">
          <div>
            <Reveal>
              <SectionLabel tone="light">Client Stories</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display font-extrabold text-[clamp(2.1rem,4.6vw,4rem)] leading-[1.03] tracking-[-0.035em] text-[#140B21]">
                Don&apos;t Just Take Our Word For It.
              </h2>
            </Reveal>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[12px] font-semibold tracking-[0.14em] text-[#5B5268] tabular-nums mr-2">
              {current.slotNumber} / 0{TESTIMONIAL_SLOTS.length}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial slot"
              className="w-12 h-12 border border-[#3B0A75]/22 hover:bg-brand-gradient hover:text-white hover:border-transparent inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial slot"
              className="w-12 h-12 border border-[#3B0A75]/22 hover:bg-brand-gradient hover:text-white hover:border-transparent inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Placeholder Slide */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-2 border border-[#3B0A75]/18 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5B5268]">
              <span className="h-1.5 w-1.5 bg-[#D91E9F]" aria-hidden="true" />
              <span>Placeholder Slot</span>
            </div>
            <p className="mt-4 text-[13px] leading-[1.6] text-[#5B5268] max-w-[30ch]">
              Honest agency standard: genuine client reviews will be displayed here as partner
              feedback is collected and approved.
            </p>
          </div>

          <div className="lg:col-span-9 min-h-[250px] sm:min-h-[230px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slotNumber}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                className="bg-[#F1ECF6]/75 border border-dashed border-[#8B239E]/35 p-8 sm:p-12"
              >
                <Quote className="w-7 h-7 text-[#8B239E]/45 mb-6" strokeWidth={1.6} />
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8B239E] mb-3">
                  {current.label}
                </p>
                <blockquote className="font-display text-[clamp(1.25rem,2.3vw,1.85rem)] font-medium leading-[1.4] tracking-[-0.02em] text-[#2B1D3B]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8 pt-6 border-t border-[#3B0A75]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-[15px] font-bold tracking-[0.04em] text-[#3B0A75]">
                      {current.author}
                    </p>
                    <p className="text-[12px] tracking-[0.12em] uppercase text-[#5B5268] mt-0.5">
                      {current.role}
                    </p>
                  </div>
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#5B5268]">
                    Pending Verified Review
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div className="mt-6 flex items-center gap-2">
              {TESTIMONIAL_SLOTS.map((slot, idx) => (
                <button
                  key={slot.slotNumber}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial slot ${slot.slotNumber}`}
                  className={`h-1.5 transition-all duration-300 cursor-pointer ${
                    idx === activeIndex ? 'w-10 bg-brand-gradient' : 'w-4 bg-[#3B0A75]/20 hover:bg-[#8B239E]/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
