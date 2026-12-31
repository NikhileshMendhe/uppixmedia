import { ArrowUpRight, Download, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { NAV_LINKS, SITE_CONFIG } from '../data/siteData'
import { BrandLogo } from './BrandLogo'

const FOOTER_SERVICES = [
  'Social Media Management',
  'Meta Ads',
  'Video Editing',
  'Graphic Design',
  'Brand Building',
]

export function Footer() {
  const socials = [
    {
      label: 'Instagram',
      handle: SITE_CONFIG.instagramLabel,
      url: SITE_CONFIG.instagramUrl,
      placeholder: SITE_CONFIG.instagramLabel,
      isInstagram: true,
    },
    {
      label: 'Facebook',
      handle: '',
      url: SITE_CONFIG.facebookUrl,
      placeholder: SITE_CONFIG.facebookLabel,
      isInstagram: false,
    },
  ]

  return (
    <footer className="bg-[#0D0814] text-[#FAF8FC] pt-20 pb-10 border-t border-[#FAF8FC]/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#FAF8FC]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Back to top">
              <BrandLogo variant="dark" showSubline />
            </a>
            <p className="mt-6 text-[15px] leading-[1.68] text-[#B2A9BF] max-w-[34ch]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="mt-5 text-[12px] tracking-[0.1em] text-[#FAF8FC]/80">
              {SITE_CONFIG.locationShort}
            </p>
            <a
              href={SITE_CONFIG.agencyProfilePdf.url}
              download={SITE_CONFIG.agencyProfilePdf.fileName}
              className="mt-6 inline-flex items-center gap-2 border border-[#FAF8FC]/20 px-4 py-2.5 text-[12px] font-semibold text-[#FAF8FC] hover:border-[#F04DB8] hover:text-[#F04DB8] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#D91E9F]" />
              <span>Agency Profile PDF</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-[#B2A9BF] hover:text-[#FAF8FC] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8] mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-[14px] text-[#B2A9BF] hover:text-[#FAF8FC] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Real Contact Details & Socials */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F04DB8] mb-5">
                Contact Us
              </h3>
              <ul className="space-y-3.5 text-[13px] text-[#B2A9BF]">
                <li>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-start gap-2.5 text-[#FAF8FC] hover:text-[#F04DB8] transition-colors"
                  >
                    <Phone className="w-4 h-4 mt-0.5 text-[#D91E9F] shrink-0" />
                    <span className="tabular-nums font-medium">{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="flex items-start gap-2.5 text-[#FAF8FC] hover:text-[#F04DB8] transition-colors"
                  >
                    <Mail className="w-4 h-4 mt-0.5 text-[#D91E9F] shrink-0" />
                    <span className="break-all font-medium">{SITE_CONFIG.emailDisplay}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 text-[#D91E9F] shrink-0" />
                  <span className="text-[#FAF8FC]/90 leading-[1.5]">{SITE_CONFIG.location}</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[#FAF8FC]/10 space-y-2.5">
              {socials.map((social) =>
                social.url ? (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 text-[13px] text-[#FAF8FC] hover:text-[#F04DB8] transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2">
                      {social.isInstagram && (
                        <Instagram className="w-4 h-4 text-[#D91E9F] group-hover:text-[#F04DB8] shrink-0" />
                      )}
                      <span>
                        {social.label}
                        {social.handle ? ` (${social.handle})` : ''}
                      </span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ) : (
                  <div
                    key={social.label}
                    className="flex items-center justify-between gap-3 text-[12px] text-[#B2A9BF]"
                  >
                    <span>{social.label}:</span>
                    <span className="text-[#FAF8FC]/60 truncate">{social.placeholder}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#B2A9BF]">
          <p>© 2026 UppixMedia. All Rights Reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 hover:text-[#F04DB8] transition-colors uppercase tracking-[0.14em] text-[11px]"
          >
            <span>Back to top</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
