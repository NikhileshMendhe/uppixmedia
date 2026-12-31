import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteData'
import { EASE_EDITORIAL } from './MotionPrimitives'

interface PdfPreviewModalProps {
  open: boolean
  onClose: () => void
}

export function PdfPreviewModal({ open, onClose }: PdfPreviewModalProps) {
  const { url, fileName, title, meta } = SITE_CONFIG.agencyProfilePdf

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#0D0814]/88 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="w-full max-w-6xl h-[90svh] bg-[#150E20] text-[#FAF8FC] border border-[#FAF8FC]/18 flex flex-col overflow-hidden shadow-[0_32px_90px_-20px_rgba(139,35,158,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-[#0D0814] border-b border-[#FAF8FC]/12 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-9 h-9 bg-brand-gradient text-white shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="pdf-modal-title"
                    className="font-display text-sm sm:text-base font-bold text-[#FAF8FC] truncate"
                  >
                    {title}
                  </h2>
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#B2A9BF]">
                    {meta}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#FAF8FC]/20 px-3.5 py-2 text-[12px] font-medium text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open</span>
                </a>
                <a
                  href={url}
                  download={fileName}
                  className="inline-flex items-center gap-1.5 bg-brand-gradient bg-brand-gradient-hover px-4 py-2 text-[12px] font-semibold text-white transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close agency profile preview"
                  className="w-9 h-9 border border-[#FAF8FC]/20 inline-flex items-center justify-center text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Frame */}
            <div className="flex-1 bg-[#1C1329] relative min-h-0">
              <iframe
                src={`${url}#view=FitH`}
                title="UppixMedia Agency Profile PDF"
                className="w-full h-full border-0"
              />
            </div>

            {/* Helpful fallback bar for mobile browsers without inline PDF viewer */}
            <div className="sm:hidden px-4 py-3 bg-[#0D0814] border-t border-[#FAF8FC]/12 text-[12px] text-[#B2A9BF] flex items-center justify-between gap-3">
              <span>Can&apos;t see the preview?</span>
              <a
                href={url}
                download={fileName}
                className="text-[#F04DB8] font-semibold underline shrink-0"
              >
                Download PDF
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
