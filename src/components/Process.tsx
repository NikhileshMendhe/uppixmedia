import { PROCESS_STEPS } from '../data/siteData'
import { Reveal, SectionLabel } from './MotionPrimitives'

export function Process() {
  return (
    <section className="bg-[#0D0814] text-[#FAF8FC] py-24 sm:py-28 lg:py-36 border-t border-[#FAF8FC]/10 grain-overlay">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-3xl mb-16 lg:mb-24">
          <Reveal>
            <SectionLabel tone="dark">Our Process</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display font-extrabold text-[clamp(2.2rem,4.8vw,4.25rem)] leading-[1.03] tracking-[-0.035em] text-[#FAF8FC]">
              Simple Process. Powerful Execution.
            </h2>
          </Reveal>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Line */}
          <div
            className="hidden lg:block absolute top-[23px] left-0 right-0 h-px bg-[#FAF8FC]/18"
            aria-hidden="true"
          />

          {/* Mobile Vertical Connecting Line */}
          <div
            className="lg:hidden absolute top-0 bottom-0 left-[19px] w-px bg-[#FAF8FC]/18"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={0.09 * idx} className="relative pl-14 lg:pl-0 group">
                {/* Node Marker */}
                <div className="absolute left-0 top-0 lg:static flex items-center gap-4 lg:mb-10">
                  <span className="relative z-10 inline-flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-[#0D0814] border border-[#FAF8FC]/25 text-[#FAF8FC] font-display text-xs lg:text-sm font-bold tabular-nums group-hover:bg-brand-gradient group-hover:border-transparent group-hover:text-white transition-all duration-300">
                    {step.number}
                  </span>
                </div>

                {/* Step Content */}
                <div className="lg:pr-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F04DB8]">
                    {step.tag}
                  </p>
                  <h3 className="mt-2.5 font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#FAF8FC]">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-[1.68] text-[#B2A9BF]">
                    {step.description}
                  </p>
                </div>

                {/* Bottom subtle accent line */}
                <div className="mt-7 h-px w-full bg-[#FAF8FC]/10 group-hover:bg-[#D91E9F]/70 transition-colors duration-500" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
