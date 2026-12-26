import { FormEvent, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Copy, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteData'
import { Reveal, SectionLabel } from './MotionPrimitives'

interface FormState {
  name: string
  business: string
  phone: string
  email: string
  service: string
  message: string
}

const INITIAL_FORM: FormState = {
  name: '',
  business: '',
  phone: '',
  email: '',
  service: 'Digital Growth Plan (Starting ₹20,000 / month)',
  message: '',
}

const SERVICE_OPTIONS = [
  'Digital Growth Plan (Starting ₹20,000 / month)',
  'Social Media Management',
  'Meta Ads & Paid Marketing',
  'Video Editing & Reels',
  'Graphic Design & Creative Content',
  'Content Strategy & Planning',
  'Brand Building & Digital Presence',
]

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.phone.trim() && !form.email.trim()) {
      nextErrors.phone = 'Provide a phone/WhatsApp number or email address.'
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact number.'
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Share a short note about your brand or goals (min. 10 characters).'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const buildSummaryMessage = () =>
    [
      'Hi UppixMedia!',
      `Name: ${form.name || '-'}`,
      form.business ? `Business: ${form.business}` : null,
      form.phone ? `Phone: ${form.phone}` : null,
      form.email ? `Email: ${form.email}` : null,
      `Interested In: ${form.service}`,
      `Project Details: ${form.message || '-'}`,
    ]
      .filter(Boolean)
      .join('\n')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
  }

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryMessage())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const waUrl = getWhatsAppUrl(
    submitted
      ? buildSummaryMessage()
      : 'Hi UppixMedia! I would like to discuss digital marketing for my business.',
  )

  return (
    <section
      id="contact"
      className="bg-brand-gradient text-white py-24 sm:py-28 lg:py-36 relative overflow-hidden"
    >
      {/* Subtle architectural line overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.12),transparent_42%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left High-Impact Final CTA Copy + Real Contact Bar */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-white" aria-hidden="true" />
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/90">
                  Start Growing Today
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display font-extrabold text-[clamp(2.5rem,5.5vw,4.9rem)] leading-[0.98] tracking-[-0.04em] text-white">
                Your Next Stage of Growth Starts Here.
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-7 text-[17px] sm:text-[19px] leading-[1.65] text-white/88 max-w-[46ch]">
                Let&apos;s build a digital presence that makes your brand stand out, connect with
                customers, and grow.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#inquiry-form"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('contact-name')?.focus()
                  }}
                  className="inline-flex items-center gap-2.5 bg-[#0D0814] text-white hover:bg-[#1C1329] px-7 py-4 text-[14px] font-semibold transition-colors group"
                >
                  <span>Let&apos;s Build Something Great</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/45 text-white hover:bg-white hover:text-[#3B0A75] px-6 py-4 text-[14px] font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Us</span>
                  </a>
                )}
              </div>
            </Reveal>

            {/* Real UppixMedia Contact Details */}
            <Reveal delay={0.26}>
              <div className="mt-14 pt-8 border-t border-white/25 space-y-5 text-[14px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="flex items-start gap-3 group"
                  >
                    <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-white/15 border border-white/25 text-white shrink-0 group-hover:bg-white group-hover:text-[#3B0A75] transition-colors">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/75">
                        Direct Email
                      </p>
                      <p className="mt-1 font-semibold text-white group-hover:underline break-all">
                        {SITE_CONFIG.emailDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-start gap-3 group"
                  >
                    <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-white/15 border border-white/25 text-white shrink-0 group-hover:bg-white group-hover:text-[#3B0A75] transition-colors">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/75">
                        Call / WhatsApp
                      </p>
                      <p className="mt-1 font-semibold text-white group-hover:underline tabular-nums">
                        {SITE_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-white/15 border border-white/25 text-white shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/75">
                        Visit Our Studio
                      </p>
                      <p className="mt-1 font-semibold text-white">{SITE_CONFIG.location}</p>
                    </div>
                  </div>

                  {SITE_CONFIG.instagramUrl && (
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group"
                    >
                      <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 bg-white/15 border border-white/25 text-white shrink-0 group-hover:bg-white group-hover:text-[#3B0A75] transition-colors">
                        <Instagram className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/75">
                          Instagram
                        </p>
                        <p className="mt-1 font-semibold text-white group-hover:underline">
                          {SITE_CONFIG.instagramLabel}
                        </p>
                      </div>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Functional Inquiry Form Card */}
          <div id="inquiry-form" className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="bg-[#0D0814] text-[#FAF8FC] p-7 sm:p-10 lg:p-11 border border-white/10 shadow-[0_30px_70px_-20px_rgba(13,8,20,0.65)]">
                {submitted ? (
                  <div className="py-6 space-y-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-gradient text-white">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8]">
                        Inquiry Ready
                      </p>
                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#FAF8FC]">
                        Thanks, {form.name}. Send your brief directly!
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.65] text-[#B2A9BF]">
                        Click below to send your pre-filled inquiry straight to UppixMedia on
                        WhatsApp ({SITE_CONFIG.phoneDisplay}) or copy it to email{' '}
                        <a href={SITE_CONFIG.emailHref} className="text-[#F04DB8] underline">
                          {SITE_CONFIG.emailDisplay}
                        </a>
                        .
                      </p>
                    </div>

                    <div className="bg-[#150E20] border border-[#FAF8FC]/12 p-4 text-[13px] leading-[1.6] text-[#FAF8FC]/92 whitespace-pre-line">
                      {buildSummaryMessage()}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      {waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 bg-brand-gradient bg-brand-gradient-hover text-white px-5 py-3.5 text-[13px] font-bold transition-all"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Send via WhatsApp</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center justify-center gap-2 border border-[#FAF8FC]/20 text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] px-5 py-3.5 text-[13px] font-semibold transition-colors cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                        <span>{copied ? 'Brief Copied!' : 'Copy Brief'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false)
                          setForm(INITIAL_FORM)
                          setErrors({})
                        }}
                        className="inline-flex items-center justify-center border border-[#FAF8FC]/20 text-[#B2A9BF] hover:text-[#FAF8FC] px-5 py-3.5 text-[13px] font-medium transition-colors cursor-pointer"
                      >
                        New
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="pb-4 border-b border-[#FAF8FC]/12 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8]">
                          Project Brief
                        </p>
                        <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#FAF8FC]">
                          Tell Us About Your Brand
                        </h3>
                      </div>
                      <SectionLabel tone="dark" className="hidden sm:inline-flex">
                        Quick Reply
                      </SectionLabel>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-2"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Full name"
                          className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none transition-colors"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-[12px] text-[#F04DB8]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-business"
                          className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-2"
                        >
                          Business / Brand
                        </label>
                        <input
                          id="contact-business"
                          type="text"
                          value={form.business}
                          onChange={(e) => setForm({ ...form, business: e.target.value })}
                          placeholder="Company name"
                          className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-2"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 ..."
                          className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none transition-colors"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-[12px] text-[#F04DB8]">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@brand.com"
                          className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none transition-colors"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-[12px] text-[#F04DB8]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-2"
                      >
                        Interested In
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] focus:border-[#D91E9F] focus:outline-none transition-colors"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0D0814] text-[#FAF8FC]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B2A9BF] mb-2"
                      >
                        Your Goals *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share what you'd like to achieve with social media, reels, or Meta ads..."
                        className="w-full bg-[#150E20] border border-[#FAF8FC]/15 px-4 py-3 text-[14px] text-[#FAF8FC] placeholder:text-[#6E637E] focus:border-[#D91E9F] focus:outline-none transition-colors resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-[12px] text-[#F04DB8]">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-between bg-brand-gradient bg-brand-gradient-hover text-white px-6 py-4 text-[14px] font-bold transition-all cursor-pointer group"
                    >
                      <span>Submit Project Inquiry</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
