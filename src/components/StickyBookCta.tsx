'use client'
import { motion } from 'framer-motion'

interface Props { onOpen: () => void }

export function StickyBookCta({ onOpen }: Props) {
  return (
    <motion.div
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.button
        onClick={onOpen}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-2 bg-white rounded-full pl-5 pr-[6px] py-[6px] shadow-xl"
      >
        <span className="text-[#0a0a0a] text-[14px] font-medium tracking-wide pr-2">
          Book the Flight
        </span>
        <span className="w-9 h-9 bg-[#1a1a1a] rounded-full grid place-items-center flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
          </svg>
        </span>
      </motion.button>
    </motion.div>
  )
}
