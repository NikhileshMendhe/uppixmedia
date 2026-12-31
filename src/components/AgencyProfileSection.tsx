import { ArrowUpRight, Download, Eye, FileText } from 'lucide-react'
import {
  AGENCY_TRACK_RECORD,
  AGENCY_TRACK_RECORD_NOTE,
  SITE_CONFIG,
} from '../data/siteData'
import { Reveal, SectionLabel } from './MotionPrimitives'

interface AgencyProfileSectionProps {
  onOpenProfilePdf: () => void
}

export function AgencyProfileSection({ onOpenProfilePdf }: AgencyProfileSectionProps) {
  const { url, fileName, title, meta, description } = SITE_CONFIG.agencyProfilePdf

  return (
    <section
      id="agency-profile"
      className="bg-[#0D0814] text-[#FAF8FC] border-t border-[#FAF8FC]/10 py-16 sm:py-20 lg:py-24 grain-overlay"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="relative bg-[#150E20] border border-[#FAF8FC]/14 p-7 sm:p-10 lg:p-12 shadow-[0_24px_70px_-28px_rgba(139,35,158,0.42)]">
            {/* Brand gradient top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-gradient" aria-hidden="true" />

            {/* Top Deck Header + Preview / Download Actions */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7 pb-9 border-b border-[#FAF8FC]/12">
              <div className="flex items-start gap-4 max-w-2xl">
                <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-brand-gradient text-white shrink-0 shadow-[0_10px_28px_-8px_rgba(217,30,159,0.55)]">
                  <FileText className="w-6 h-6" />
                </span>
                <div>
                  <SectionLabel tone="dark">Agency Profile · {meta}</SectionLabel>
                  <h2 className="mt-2.5 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#FAF8FC]">
                    We Don&apos;t Just Market Businesses.{' '}
                    <span className="text-brand-gradient">We Build Growth.</span>
                  </h2>
                  <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.6] text-[#B2A9BF]">
                    {description}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenProfilePdf}
                  className="inline-flex items-center justify-center gap-2 border border-[#FAF8FC]/25 text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] px-6 py-3.5 text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview {title.replace('UppixMedia ', '')}</span>
                </button>
                <a
                  href={url}
                  download={fileName}
                  className="inline-flex items-center justify-center gap-2 bg-brand-gradient bg-brand-gradient-hover text-white px-6 py-3.5 text-[13px] font-semibold shadow-[0_10px_26px_-8px_rgba(217,30,159,0.55)] transition-all group"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Deck</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* 4 Key Agency Track Record Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-[#FAF8FC]/12 mt-9">
              {AGENCY_TRACK_RECORD.map((stat) => (
                <div
                  key={stat.value}
                  className="border-r border-b lg:border-b-0 border-[#FAF8FC]/12 p-6 sm:p-7"
                >
                  <span className="block h-[3px] w-10 bg-brand-gradient mb-4" aria-hidden="true" />
                  <p className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-extrabold tracking-[-0.03em] text-[#FAF8FC] tabular-nums leading-tight">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[14px] font-semibold text-[#FAF8FC]/92 leading-[1.35]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-[12px] text-[#B2A9BF]">{stat.sublabel}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[12px] text-[#B2A9BF]/90">{AGENCY_TRACK_RECORD_NOTE}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
