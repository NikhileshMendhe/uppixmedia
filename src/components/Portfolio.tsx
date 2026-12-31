import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import {
  CLIENT_EXPERIENCE_BRANDS,
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
} from '../data/siteData'
import { EASE_EDITORIAL, Reveal, SectionLabel } from './MotionPrimitives'

interface PortfolioProps {
  onOpenInquiry: (source?: string) => void
}

export function Portfolio({ onOpenInquiry }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)

  const filtered =
    activeFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.filterKey === activeFilter)

  return (
    <section id="work" className="bg-[#FAF8FC] text-[#140B21] py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-12 border-b border-[#3B0A75]/12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel tone="light">Selected Projects</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display font-extrabold text-[clamp(2.2rem,4.8vw,4.25rem)] leading-[1.03] tracking-[-0.035em] text-[#140B21]">
                Creativity Looks Better When It Delivers.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
            <Reveal delay={0.12}>
              <p className="text-[13px] text-[#5B5268] max-w-[44ch] lg:text-right leading-[1.6]">
                Curated <span className="font-semibold text-[#3B0A75]">sample concepts</span> illustrating our visual direction across key digital categories. Real client projects can be swapped in easily via{' '}
                <code className="text-[12px] bg-[#F1ECF6] px-1.5 py-0.5 text-[#3B0A75]">
                  src/data/siteData.ts
                </code>
                .
              </p>
            </Reveal>
          </div>
        </div>

        {/* Real Brand Experience Showcase (from UppixMedia Agency Profile PDF) */}
        <Reveal delay={0.1} className="mt-10 pb-12 border-b border-[#3B0A75]/12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8B239E]">
                Experience &amp; Sector Exposure
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-[28px] font-extrabold tracking-[-0.03em] text-[#140B21]">
                Trusted to Build, Manage &amp; Grow Brands.
              </h3>
            </div>
            <p className="text-[13px] text-[#5B5268] max-w-[44ch] leading-[1.55]">
              Our experience spans events, beauty, education, marketplaces, and solar energy—tailoring
              each strategy to the business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLIENT_EXPERIENCE_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="border-l-[3px] border-[#8B239E] bg-[#F1ECF6]/80 px-5 py-4 hover:bg-[#F1ECF6] transition-colors"
              >
                <p className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#140B21]">
                  {brand.name}
                </p>
                <p className="mt-1 text-[13px] text-[#5B5268]">{brand.sector}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 mb-12 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter portfolio categories"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-[12px] font-semibold tracking-[0.12em] uppercase transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'bg-brand-gradient text-white border-transparent shadow-[0_6px_18px_-6px_rgba(217,30,159,0.5)]'
                    : 'bg-transparent text-[#564D63] border-[#3B0A75]/18 hover:border-[#D91E9F] hover:text-[#3B0A75]'
                }`}
              >
                {filter}
              </button>
            )
          })}
        </div>

        {/* Editorial Asymmetric Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-x-7 gap-y-14">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const allGridSpans = [
                'md:col-span-7',
                'md:col-span-5',
                'md:col-span-5',
                'md:col-span-7',
                'md:col-span-6',
                'md:col-span-6',
              ]
              const colSpan =
                activeFilter === 'All'
                  ? allGridSpans[idx % allGridSpans.length]
                  : 'md:col-span-6'

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                  className={`${colSpan} group flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E9F]"
                  >
                    <div className="relative overflow-hidden aspect-[4/3] md:aspect-auto md:h-[360px] lg:h-[430px] bg-[#F1ECF6] border border-[#3B0A75]/12">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      {/* Top-left sample concept pill */}
                      <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0D0814]/90 text-[#FAF8FC] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase">
                        <span className="h-1.5 w-1.5 bg-[#D91E9F]" aria-hidden="true" />
                        <span>{project.statusLabel}</span>
                      </div>

                      {/* Hover arrow badge */}
                      <div className="absolute bottom-4 right-4 w-11 h-11 bg-brand-gradient text-white inline-flex items-center justify-center opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#3B0A75]/12 pb-4">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5B5268]">
                          {project.category}
                        </p>
                        <h3 className="mt-1.5 font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#140B21] group-hover:text-[#3B0A75] transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <span className="font-display text-sm font-bold text-[#8B239E] tabular-nums shrink-0">
                        {project.index}
                      </span>
                    </div>
                  </button>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0D0814]/88 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="relative w-full max-w-4xl bg-[#FAF8FC] text-[#140B21] border border-[#3B0A75]/18 overflow-hidden my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#0D0814] text-[#FAF8FC] hover:bg-brand-gradient inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 aspect-[4/3] md:aspect-auto bg-[#F1ECF6]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5B5268]">
                      <span className="h-1.5 w-1.5 bg-[#D91E9F]" aria-hidden="true" />
                      <span>{selectedProject.statusLabel} · {selectedProject.index}</span>
                    </div>
                    <p className="mt-4 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#8B239E]">
                      {selectedProject.category}
                    </p>
                    <h3
                      id="project-modal-title"
                      className="mt-2 font-display text-2xl sm:text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em]"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.65] text-[#564D63]">
                      {selectedProject.summary}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[#3B0A75]/12">
                      <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5B5268] mb-3">
                        Typical Deliverables
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.deliverables.map((item) => (
                          <span
                            key={item}
                            className="border border-[#3B0A75]/20 px-3 py-1 text-[12px] font-medium text-[#3B0A75]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.category
                      setSelectedProject(null)
                      onOpenInquiry(`Portfolio — ${title}`)
                    }}
                    className="mt-8 w-full inline-flex items-center justify-between bg-brand-gradient bg-brand-gradient-hover text-white px-6 py-4 text-[13px] font-semibold transition-all cursor-pointer"
                  >
                    <span>Discuss a Similar Campaign</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
