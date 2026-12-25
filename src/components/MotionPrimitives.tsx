import { ReactNode } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode
  delay?: number
  y?: number
  once?: boolean
}

export function Reveal({ children, delay = 0, y = 26, once = true, className = '', ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-72px' }}
      transition={{ duration: 0.72, delay, ease: EASE_EDITORIAL }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

interface TextMaskRevealProps {
  children: ReactNode
  delay?: number
  className?: string
  immediate?: boolean
}

export function TextMaskReveal({ children, delay = 0, className = '', immediate = false }: TextMaskRevealProps) {
  if (immediate) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block"
          initial={{ y: '108%', opacity: 0.001 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
        >
          {children}
        </motion.span>
      </span>
    )
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '106%', opacity: 0.001 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.78, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.span>
    </span>
  )
}

interface SectionLabelProps {
  children: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionLabel({ children, tone = 'dark', className = '' }: SectionLabelProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className="h-2 w-2 bg-brand-gradient shrink-0" aria-hidden="true" />
      <span
        className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${
          tone === 'dark' ? 'text-[#B2A9BF]' : 'text-[#5B5268]'
        }`}
      >
        {children}
      </span>
    </div>
  )
}
