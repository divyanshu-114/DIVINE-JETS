'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'

export function Navbar() {
  const { scrollY } = useScroll()

  const bg   = useTransform(scrollY, [0, 80], ['rgba(5,5,5,0)', 'rgba(5,5,5,0.6)'])
  const blur = useTransform(scrollY, [0, 80], ['blur(0px)', 'blur(12px)'])

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-50 flex items-center px-8 h-[52px]"
      style={{ backgroundColor: bg, backdropFilter: blur }}
    >
      {/* Left nav */}
      <nav className="flex items-center gap-8 flex-1">
        {(['About', 'Our Fleet', 'Advantages', 'Global'] as const).map((label) => (
          <Link
            key={label}
            href={`#${label.toLowerCase().replace(' ', '-')}`}
            className="text-[13px] text-white/80 hover:text-white transition-colors tracking-wide"
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* Center logo */}
      <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none">
        <span className="text-white text-[17px] font-light tracking-[0.18em]">
          Divine Jets
        </span>
      </div>

      {/* Right contact */}
      <div className="flex items-center gap-7 flex-1 justify-end">
        <a
          href="tel:+916205978407"
          className="text-[13px] text-white/70 hover:text-white transition-colors tracking-wide"
        >
          +91 62059 78407
        </a>
        <a
          href="mailto:divyanshu.singh.1879@gmail.com"
          className="text-[13px] text-white/70 hover:text-white transition-colors tracking-wide"
        >
          divyanshu.singh.1879@gmail.com
        </a>
      </div>
    </motion.header>
  )
}
