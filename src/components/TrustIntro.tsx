import { CAPABILITIES_MARQUEE } from '../data/siteData'
import { Reveal, SectionLabel } from './MotionPrimitives'

export function TrustIntro() {
  const repeatedItems = [...CAPABILITIES_MARQUEE, ...CAPABILITIES_MARQUEE]

  return (
    <section id="intro" className="bg-[#FAF8FC] text-[#140B21] border-t border-[#3B0A75]/10">
      {/* Editorial Statement Block */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-3 pt-2">
            <Reveal>
              <SectionLabel tone="light">Digital Presence</SectionLabel>
            </Reveal>
          </div>

          <div className="lg:col-span-9">
            <Reveal delay={0.08}>
              <h2 className="font-display font-extrabold text-[clamp(2.2rem,5vw,4.35rem)] leading-[1.03] tracking-[-0.035em] text-[#140B21] max-w-[18ch]">
                Good Businesses Deserve{' '}
                <span className="text-brand-gradient-light">Great Digital Presence</span>.
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-t border-[#3B0A75]/12 pt-8">
                <p className="md:col-span-8 text-[17px] sm:text-[19px] leading-[1.68] text-[#3D334A]">
                  Your customers are online. Your competitors are online. Your brand should be
                  impossible to overlook. UppixMedia combines strategy, creative content, and
                  performance marketing to help businesses stand out and grow.
                </p>
                <div className="md:col-span-4 flex md:justify-end">
                  <div className="border-l-2 border-[#D91E9F] pl-4 py-1">
                    <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5B5268]">
                      Brand Standard
                    </p>
                    <p className="mt-1 font-display text-[15px] font-bold text-[#3B0A75]">
                      Clarity. Consistency. Conversion.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Capability Strip */}
      <div
        className="border-y border-[#FAF8FC]/10 bg-[#0D0814] text-[#FAF8FC] py-5 sm:py-6 overflow-hidden select-none"
        aria-label="Core agency capabilities"
      >
        <div className="marquee-track flex items-center">
          {repeatedItems.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center shrink-0">
              <span className="font-display text-[clamp(1.15rem,2.4vw,1.9rem)] font-bold tracking-[0.06em] uppercase px-6 sm:px-9 text-[#FAF8FC] hover:text-[#F04DB8] transition-colors">
                {item}
              </span>
              <span
                className="text-[#D91E9F] font-display text-xl sm:text-2xl font-light"
                aria-hidden="true"
              >
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
