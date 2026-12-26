import { FormEvent, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Copy, MessageCircle, X } from 'lucide-react'
import { getWhatsAppUrl } from '../data/siteData'
import { EASE_EDITORIAL } from './MotionPrimitives'

interface InquiryModalProps {
  open: boolean
  contextLabel?: string
  onClose: () => void
}

export function InquiryModal({ open, contextLabel = 'General Inquiry', onClose }: InquiryModalProps) {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [business, setBusiness] = useState('')
  const [goal, setGoal] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      setSubmitted(false)
      setError('')
      setCopied(false)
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

  const summaryMessage = [
    'Hi UppixMedia!',
    `Topic: ${contextLabel}`,
    `Name: ${name || '-'}`,
    business ? `Brand: ${business}` : null,
    `Contact: ${contact || '-'}`,
    `Goal: ${goal || '-'}`,
  ]
    .filter(Boolean)
    .join('\n')

  const waUrl = getWhatsAppUrl(summaryMessage)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !contact.trim() || goal.trim().length < 6) {
      setError('Please fill in your name, phone/email, and a short note about your goals.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#0D0814]/84 backdrop-blur-md flex justify-end"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-drawer-title"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            className="w-full max-w-lg h-full bg-[#0D0814] text-[#FAF8FC] border-l border-[#FAF8FC]/14 p-7 sm:p-10 overflow-y-auto flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#FAF8FC]/12">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#F04DB8]">
                    {contextLabel}
                  </p>
                  <h2
                    id="inquiry-drawer-title"
                    className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]"
                  >
                    Let&apos;s Grow Your Brand.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inquiry drawer"
                  className="w-10 h-10 border border-[#FAF8FC]/18 inline-flex items-center justify-center hover:border-[#F04DB8] hover:text-[#F04DB8] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-8 space-y-5">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-gradient text-white">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">
                    Your inquiry is ready, {name}.
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#B2A9BF]">
                    Send this brief directly to UppixMedia on WhatsApp (+91 7385616376) or copy it
                    to send via email (uppixservices@gmail.com).
                  </p>
                  <div className="bg-[#150E20] border border-[#FAF8FC]/12 p-4 text-[13px] leading-[1.6] whitespace-pre-line text-[#FAF8FC]/92">
                    {summaryMessage}
                  </div>
                  <div className="flex flex-col gap-3">
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 bg-brand-gradient bg-brand-gradient-hover text-white px-6 py-3.5 text-[13px] font-bold transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Launch WhatsApp Chat</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={copyBrief}
                      className="w-full inline-flex items-center justify-center gap-2 border border-[#FAF8FC]/20 text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] px-6 py-3.5 text-[13px] font-semibold cursor-pointer transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                      <span>{copied ? 'Copied to Clipboard!' : 'Copy Brief'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <p className="text-[14px] leading-[1.6] text-[#B2A9BF]">
                    Share a quick snapshot of your business and we&apos;ll help you plan the right
                    digital growth approach.
                  </p>

                  <div>
                    <label
                      htmlFor="drawer-name"
                      className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="drawer-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-business"
                      className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      id="drawer-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Your brand or company"
                      className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-contact"
                      className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-1.5"
                    >
                      Phone / WhatsApp or Email *
                    </label>
                    <input
                      id="drawer-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 ... or email@domain.com"
                      className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-goal"
                      className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-1.5"
                    >
                      How Can We Help? *
                    </label>
                    <textarea
                      id="drawer-goal"
                      rows={4}
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="Tell us about your social media, reels, branding, or Meta Ads goals..."
                      className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none resize-none"
                    />
                  </div>

                  {error && <p className="text-[12px] text-[#F04DB8]">{error}</p>}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-between bg-brand-gradient bg-brand-gradient-hover text-white px-6 py-4 text-[14px] font-bold transition-all cursor-pointer group"
                  >
                    <span>Prepare Project Brief</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>

            <div className="mt-10 pt-6 border-t border-[#FAF8FC]/10 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#B2A9BF]">
              <span>+91 7385616376</span>
              <span>Starting ₹20,000+ / mo</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
