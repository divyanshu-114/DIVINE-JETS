'use client'
import { motion } from 'framer-motion'

const FEATURES = [
  {
    title: 'Direct Access to\nPrivate Travel',
    body: 'Fly beyond boundaries. Our global operations ensure seamless, personalized travel experiences — from the first call to landing. Every journey is tailored to your comfort, privacy, and schedule.',
  },
  {
    title: 'Your Freedom to\nEnjoy Life',
    body: 'We value your time above all. Divine Jets gives you the freedom to live, work, and relax wherever life takes you — without compromise.',
  },
  {
    title: 'Precision and\nExcellence',
    body: 'Each detail of your flight — from route planning to in-flight service — reflects our exacting crew and fleet standards, ensuring reliability in every mission.',
  },
  {
    title: 'Global Reach,\nPersonal Touch',
    body: 'With access to destinations in over 150 countries, Divine Jets brings the world closer to you. Our experts manage every aspect of your flight, guaranteeing a smooth and effortless journey.',
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      style={{
        background: 'linear-gradient(180deg, #7fb3d3 0%, #a2c5e5 20%, #c0d8ef 42%, #cddde9 70%, #e5eef5 100%)',
      }}
      className="px-8 pt-0 pb-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pt-20 pb-20"
      >
        <p
          className="text-white font-bold leading-[0.92]"
          style={{ fontSize: 'clamp(28px, 4.5vw, 68px)', letterSpacing: '-0.02em', maxWidth: '92vw' }}
        >
          From international executives to global industries,
          our clients trust us to deliver on time, every time.
        </p>
      </motion.div>

      {/* Logo row */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex items-center gap-6 mb-20"
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.5" opacity="0.7">
          <circle cx="16" cy="16" r="14"/>
          <ellipse cx="16" cy="16" rx="6" ry="14"/>
          <line x1="2" y1="16" x2="30" y2="16"/>
          <line x1="4" y1="9"  x2="28" y2="9"/>
          <line x1="4" y1="23" x2="28" y2="23"/>
        </svg>
        <span className="text-white font-bold text-2xl tracking-tight opacity-80">JR</span>
        <div className="w-px h-8 bg-white/30" />
        <div>
          <p className="text-white/80 text-[11px] font-semibold tracking-[0.15em] uppercase">Divine Jets</p>
          <p className="text-white/50 text-[11px] tracking-[0.15em] uppercase">Global Private Aviation</p>
        </div>
      </motion.div>

      {/* 2×2 feature grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3
              className="text-white font-bold leading-tight mb-3"
              style={{ fontSize: 'clamp(20px, 2.5vw, 30px)', letterSpacing: '-0.02em', whiteSpace: 'pre-line' }}
            >
              {f.title}
            </h3>
            <div className="w-6 h-px bg-white/40 mb-3" />
            <p className="text-white/65 text-[13px] leading-relaxed max-w-sm">
              {f.body}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom padding that ends at the exact color the FleetMorph entry overlay starts at */}
      <div className="pb-24" />
    </section>
  )
}
