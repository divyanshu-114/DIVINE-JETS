'use client'
import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const DESTINATIONS = [
  'Monaco', 'Paris', 'Tel Aviv', 'Geneva', 'Melbourne',
  'Florence', 'Dubai', 'New York', 'Tokyo', 'London',
  'Singapore', 'Miami', 'Zurich', 'Los Angeles', 'Riyadh',
  'Bangkok', 'Cairo', 'Berlin', 'Mykonos', 'Hong Kong',
]

export function GlobalSection() {
  const [activeIdx, setActiveIdx]   = useState(3)
  const [isHovering, setIsHovering] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isHovering) {
      intervalRef.current = setInterval(() => {
        setActiveIdx((i) => (i + 1) % DESTINATIONS.length)
      }, 900)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isHovering])

  const visibleDests = Array.from({ length: 5 }, (_, i) => {
    const idx = (activeIdx - 2 + i + DESTINATIONS.length) % DESTINATIONS.length
    return { name: DESTINATIONS[idx], offset: i - 2 }
  })

  return (
    <section id="global" className="relative bg-[#050505]">

      {/* ── Sub-section A: Destinations ticker ── */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          style={{
            fontSize: 'clamp(120px, 22vw, 300px)',
            fontWeight: 900,
            color: 'rgba(255,255,255,0.03)',
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          Global
        </div>

        <div
          className="relative z-10 flex items-center gap-5 cursor-pointer flex-wrap justify-center px-8"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onClick={() => setActiveIdx((activeIdx + 1) % DESTINATIONS.length)}
        >
          <span className="text-white text-[28px] font-medium tracking-tight">Fly anywhere</span>
          <span className="text-white/40 text-[22px]">—</span>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white" opacity="0.8">
            <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
          </svg>
          <span className="text-white/40 text-[22px]">—</span>

          {/* Vertical destination slot */}
          <div className="relative h-[200px] overflow-hidden flex flex-col items-start justify-center w-[260px]">
            {visibleDests.map(({ name, offset }) => (
              <motion.div
                key={`${name}-${offset}`}
                className="absolute w-full text-white"
                style={{ top: `calc(50% + ${offset * 40}px)`, transform: 'translateY(-50%)' }}
                animate={{
                  opacity: offset === 0 ? 1 : Math.max(0, 0.25 - Math.abs(offset) * 0.1),
                  fontSize: offset === 0 ? '36px' : `${Math.max(14, 28 - Math.abs(offset) * 6)}px`,
                  fontWeight: offset === 0 ? 700 : 400,
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {name}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Sub-section B: Globe + contact ── */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

        {/* Giant "Global" bg text */}
        <div
          className="absolute inset-x-0 top-0 text-center pointer-events-none select-none overflow-hidden"
          style={{
            fontSize: 'clamp(120px, 22vw, 300px)',
            fontWeight: 900,
            color: 'rgba(255,255,255,0.04)',
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          Global
        </div>

        {/* Globe video */}
        <div className="absolute inset-0 flex items-center justify-center">
          <video
            src="/globe-loop.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] object-cover rounded-full"
            style={{ opacity: 0.75, filter: 'contrast(1.1) brightness(0.9)' }}
          />
        </div>

        {/* Cream info card — top-left */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute top-12 left-8 bg-[#f5f0e8] rounded-2xl p-7 max-w-[320px] z-10"
        >
          <p className="text-[#0a0a0a] font-bold text-2xl tracking-tight mb-4">JR</p>
          <p className="text-[#0a0a0a]/60 text-[13px] leading-relaxed">
            Each journey reflects years of expertise, precision, and trust.
            From last-minute charters to intercontinental business routes —
            Divine Jets ensures safety, discretion, and excellence in every flight.
          </p>
        </motion.div>

        {/* Bottom-left: headline */}
        <div className="absolute bottom-16 left-8 z-10">
          <h2
            className="text-white font-bold leading-tight"
            style={{ fontSize: 'clamp(28px, 3.5vw, 50px)', letterSpacing: '-0.02em' }}
          >
            Fly anywhere with<br />total comfort and<br />control
          </h2>
        </div>

        {/* Bottom-right: contact */}
        <div className="absolute bottom-16 right-8 text-right z-10">
          <a href="mailto:divyanshu.singh.1879@gmail.com"
             className="block text-white text-[16px] tracking-wide hover:text-white/70 transition-colors mb-1">
            divyanshu.singh.1879@gmail.com
          </a>
          <a href="tel:+916205978407"
             className="block text-white text-[16px] tracking-wide hover:text-white/70 transition-colors mb-5">
            +91 62059 78407
          </a>
          <div className="flex items-center justify-end gap-3">
            <div className="w-6 h-px bg-white/25" />
            <div className="text-right">
              <p className="text-white/35 text-[10px] tracking-[0.2em] uppercase">For</p>
              <p className="text-white/35 text-[10px] tracking-[0.2em] uppercase">Inquiries</p>
            </div>
          </div>
        </div>

      </div>

    </section>
  )
}
