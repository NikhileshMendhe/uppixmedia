import {
  ArrowUpRight,
  Compass,
  Film,
  Layers,
  Share2,
  Sparkles,
  Target,
} from 'lucide-react'
import { PRINTING_AND_BRANDING_ITEMS, SERVICES, ServiceItem } from '../data/siteData'
import { Reveal, SectionLabel } from './MotionPrimitives'

const ICON_MAP: Record<ServiceItem['icon'], typeof Share2> = {
  share: Share2,
  target: Target,
  film: Film,
  layers: Layers,
  compass: Compass,
  sparkles: Sparkles,
}

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="bg-[#0D0814] text-[#FAF8FC] py-24 sm:py-28 lg:py-36 grain-overlay"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 lg:pb-20 border-b border-[#FAF8FC]/12">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel tone="dark">What We Do</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display font-extrabold text-[clamp(2.2rem,4.8vw,4.25rem)] leading-[1.03] tracking-[-0.035em] text-[#FAF8FC] max-w-[16ch]">
                Everything Your Brand Needs to Grow Digitally.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Reveal delay={0.14}>
              <p className="text-[15px] leading-[1.65] text-[#B2A9BF] max-w-[36ch]">
                Six integrated disciplines designed to elevate your online presence, sharpen your
                brand message, and turn attention into inquiries.
              </p>
            </Reveal>
          </div>
        </div>

        {/* 6-Service Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-[#FAF8FC]/12">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon]
            return (
              <Reveal
                key={service.number}
                delay={0.05 * idx}
                className="relative flex flex-col justify-between border-r border-b border-[#FAF8FC]/12 p-8 sm:p-10 bg-[#0D0814] hover:bg-[#150E20] transition-all duration-500 group"
              >
                {/* Top brand gradient indicator line on hover */}
                <span
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-brand-gradient scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-start justify-between mb-9">
                    <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F04DB8] tabular-nums">
                      {service.number}
                    </span>
                    <span className="inline-flex items-center justify-center w-11 h-11 border border-[#FAF8FC]/15 text-[#FAF8FC] group-hover:border-transparent group-hover:bg-brand-gradient group-hover:text-white transition-all duration-300">
                      <Icon className="w-[19px] h-[19px]" strokeWidth={1.6} />
                    </span>
                  </div>

                  <h3 className="font-display text-[22px] sm:text-[24px] font-bold leading-[1.18] tracking-[-0.02em] text-[#FAF8FC] uppercase">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.62] text-[#B2A9BF]">
                    {service.description}
                  </p>

                  {/* Includes List */}
                  <div className="mt-7 pt-6 border-t border-[#FAF8FC]/10">
                    <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B2A9BF] mb-3.5">
                      Includes
                    </p>
                    <ul className="space-y-2.5">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] text-[#FAF8FC]/88 leading-[1.45]"
                        >
                          <span
                            className="mt-[7px] h-1.5 w-1.5 bg-[#D91E9F] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Footer */}
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="mt-9 inline-flex items-center justify-between w-full pt-4 border-t border-[#FAF8FC]/10 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] group-hover:text-[#F04DB8] transition-colors cursor-pointer"
                >
                  <span>Inquire About This</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Reveal>
            )
          })}
        </div>
        {/* Pillar 04 from Agency Profile PDF: Printing & Outdoor Branding */}
        <Reveal delay={0.12} className="mt-10">
          <div className="border border-[#FAF8FC]/14 bg-[#150E20] p-7 sm:p-9 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-md">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8]">
                Beyond the Screen
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#FAF8FC]">
                Printing &amp; Offline Branding
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#B2A9BF]">
                We carry your identity into print and outdoor materials so customers recognize
                your brand both online and in the real world.
              </p>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PRINTING_AND_BRANDING_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 border border-[#FAF8FC]/12 bg-[#0D0814]/65 px-4 py-3 text-[13px] font-medium text-[#FAF8FC]/90"
                >
                  <span className="h-1.5 w-1.5 bg-[#D91E9F] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
