import { Compass, Layers, TrendingUp } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteData'
import { Reveal, SectionLabel } from './MotionPrimitives'

const PILLARS = [
  {
    icon: Layers,
    number: '01',
    label: 'Creativity',
    title: 'Crafted Visual Identity',
    text: 'Minimal, high-impact design systems and video content that make your business look unmistakably credible.',
  },
  {
    icon: Compass,
    number: '02',
    label: 'Marketing',
    title: 'Audience-First Strategy',
    text: 'Intentional content calendars and targeted Meta campaigns aligned with how real customers discover and buy.',
  },
  {
    icon: TrendingUp,
    number: '03',
    label: 'Growth',
    title: 'Sustainable Momentum',
    text: 'Disciplined execution, active monitoring, and ongoing refinement built for long-term brand authority.',
  },
]

export function About() {
  return (
    <section id="about" className="bg-[#FAF8FC] text-[#140B21] py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel tone="light">Who We Are</SectionLabel>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display font-extrabold text-[clamp(2.1rem,4.4vw,3.9rem)] leading-[1.04] tracking-[-0.035em] text-[#140B21]">
                We Turn Digital Potential Into Real Business Growth.
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-8 text-[17px] leading-[1.7] text-[#433952] max-w-[54ch]">
                UppixMedia is a digital marketing and creative agency focused on helping businesses
                establish a strong online presence. From strategic content creation to
                performance-driven advertising, we bring every part of your digital brand together
                under one roof.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 pt-8 border-t border-[#3B0A75]/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#5B5268] font-semibold">
                    Studio
                  </p>
                  <p className="mt-1.5 font-display text-[15px] font-bold text-[#3B0A75]">
                    Gadge Nagar, Amravati
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#5B5268] font-semibold">
                    Model
                  </p>
                  <p className="mt-1.5 font-display text-[15px] font-bold text-[#3B0A75]">
                    Full-Stack Creative
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#5B5268] font-semibold">
                    Approach
                  </p>
                  <p className="mt-1.5 font-display text-[15px] font-bold text-[#3B0A75]">
                    Strategy → Scale
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-6">
            <Reveal delay={0.14}>
              <div className="relative">
                <div className="overflow-hidden aspect-[4/3] bg-[#F1ECF6] border border-[#3B0A75]/12">
                  <img
                    src={SITE_CONFIG.media.aboutStudio}
                    alt="Minimalist UppixMedia creative studio workspace with monochrome swatches and violet-magenta accent"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#5B5268]">
                  <span>Creative Direction &amp; Brand Systems</span>
                  <span>UppixMedia Studio</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Three Supporting Visual Elements: Creativity / Marketing / Growth */}
        <div className="mt-20 lg:mt-24 grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#3B0A75]/12">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <Reveal
                key={pillar.number}
                delay={0.08 * idx}
                className="border-r border-b border-[#3B0A75]/12 p-8 sm:p-10 bg-[#FAF8FC] hover:bg-[#0D0814] hover:text-[#FAF8FC] transition-colors duration-500 group"
              >
                <div className="flex items-start justify-between mb-10">
                  <span className="inline-flex items-center justify-center w-11 h-11 border border-[#3B0A75]/20 group-hover:border-transparent group-hover:bg-brand-gradient text-[#3B0A75] group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.65} />
                  </span>
                  <span className="text-[12px] font-semibold tracking-[0.12em] text-[#5B5268] group-hover:text-[#F04DB8] tabular-nums transition-colors">
                    {pillar.number} / {pillar.label.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-[-0.025em]">
                  {pillar.title}
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.65] text-[#564D63] group-hover:text-[#B2A9BF] transition-colors">
                  {pillar.text}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
