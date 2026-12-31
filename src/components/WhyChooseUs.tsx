import { COMMITMENT_STATEMENT, DIFFERENTIATORS } from '../data/siteData'
import { Reveal, SectionLabel } from './MotionPrimitives'

export function WhyChooseUs() {
  return (
    <section className="bg-[#FAF8FC] text-[#140B21] py-24 sm:py-28 lg:py-36 border-t border-[#3B0A75]/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <SectionLabel tone="light">Why UppixMedia</SectionLabel>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display font-extrabold text-[clamp(2.2rem,4.5vw,3.95rem)] leading-[1.03] tracking-[-0.035em] text-[#140B21]">
                Not Just Another Marketing Agency.
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 text-[17px] leading-[1.7] text-[#433952] max-w-[44ch]">
                We combine creative thinking with marketing strategy to make sure your brand
                doesn&apos;t just look good online, it grows with purpose.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 bg-[#0D0814] text-[#FAF8FC] p-7 border-l-4 border-[#D91E9F]">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8]">
                  Our Core Belief
                </p>
                <p className="mt-2.5 font-display text-[19px] font-semibold leading-[1.35]">
                  &ldquo;We Don&apos;t Just Market Brands. We Make Them Impossible to Ignore.&rdquo;
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-6 bg-[#F1ECF6] text-[#140B21] p-7 border border-[#3B0A75]/14">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8B239E]">
                  {COMMITMENT_STATEMENT.heading}
                </p>
                <p className="mt-3 text-[14px] leading-[1.68] text-[#433952]">
                  {COMMITMENT_STATEMENT.paragraphOne}
                </p>
                <p className="mt-3 text-[14px] font-medium leading-[1.62] text-[#3B0A75]">
                  {COMMITMENT_STATEMENT.paragraphTwo}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Editorial Differentiator List */}
          <div className="lg:col-span-7 border-t border-[#3B0A75]/15">
            {DIFFERENTIATORS.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={0.05 * idx}
                className="group border-b border-[#3B0A75]/15 py-8 sm:py-9 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 transition-colors duration-300 hover:bg-[#F1ECF6]/75 px-2 sm:px-4 -mx-2 sm:-mx-4"
              >
                <span className="font-display text-[13px] font-bold tracking-[0.14em] text-[#5B5268] group-hover:text-[#D91E9F] tabular-nums pt-1 shrink-0 transition-colors">
                  {item.index}
                </span>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#140B21]">
                      {item.title}
                    </h3>
                    <span
                      className="h-2.5 w-2.5 bg-[#3B0A75]/20 group-hover:bg-brand-gradient transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#564D63] max-w-[54ch]">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
