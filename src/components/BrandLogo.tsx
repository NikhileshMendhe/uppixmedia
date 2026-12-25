import uppixMark from '../assets/uppixmedia-mark.png'

interface BrandLogoProps {
  variant?: 'dark' | 'light'
  showSubline?: boolean
  className?: string
}

/**
 * Official UppixMedia transparent UM logo mark paired with crisp
 * Manrope typography matching the brand's indigo → magenta identity.
 */
export function BrandLogo({ variant = 'dark', showSubline = false, className = '' }: BrandLogoProps) {
  const primaryText = variant === 'dark' ? '#FAF8FC' : '#3B0A75'
  const mutedText = variant === 'dark' ? '#B2A9BF' : '#5B5268'

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={uppixMark}
        alt="UppixMedia mark"
        width={38}
        height={32}
        className="h-8 w-auto object-contain shrink-0 drop-shadow-[0_0_12px_rgba(217,30,159,0.28)]"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[19px] sm:text-[20px] font-extrabold tracking-[-0.025em]">
          <span style={{ color: primaryText }}>Uppix</span>
          <span className={variant === 'dark' ? 'text-brand-gradient' : 'text-brand-gradient-light'}>
            Media
          </span>
        </span>
        {showSubline && (
          <span
            className="mt-1 text-[9px] tracking-[0.2em] uppercase font-medium"
            style={{ color: mutedText }}
          >
            Digital Marketing Agency
          </span>
        )}
      </span>
    </span>
  )
}
