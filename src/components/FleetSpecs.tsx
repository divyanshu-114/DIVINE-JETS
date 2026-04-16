'use client'
import { motion } from 'framer-motion'

const SPECS = [
  { label: 'Maximum Operating Range', value: '11,263 KM' },
  { label: 'Speed',                   value: '480 KNOTS' },
  { label: 'Endurance',               value: '14 HRS (Max. for EU-based aircraft)' },
  { label: 'Cruising Altitude',       value: '15,544 M' },
  { label: 'Passenger Capacity',      value: 'Up to 12 seats (+1 cabin server)' },
  { label: 'Baggage Capacity',        value: '5.52 M³' },
  { label: 'Cabin Length',            value: '14.05 M' },
  { label: 'Cabin Width',             value: '2.49 M' },
  { label: 'Cabin Height',            value: '1.92 M' },
]

export function FleetSpecs() {
  return (
    <section
      className="relative min-h-screen px-8 pt-16 pb-20 overflow-hidden"
      style={{ background: '#f0ead8' }}
    >
      {/* Top: Gulfstream / 650ER */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-[#0a0a0a]/50 text-[13px] tracking-[0.14em] uppercase mb-1">Gulfstream</p>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#0a0a0a] font-bold leading-none"
            style={{ fontSize: 'clamp(80px, 16vw, 220px)', letterSpacing: '-0.04em' }}
          >
            650ER
          </motion.h2>
        </div>

        <div className="max-w-[340px] pt-2 text-right">
          <h3
            className="text-[#0a0a0a] font-bold leading-tight mb-4"
            style={{ fontSize: 'clamp(22px, 2.8vw, 38px)', letterSpacing: '-0.02em' }}
          >
            Ultra-long-range<br />Aircraft
          </h3>
          <p className="text-[#0a0a0a]/40 text-[10px] tracking-[0.18em] uppercase mb-2">
            Direct access to private travel
          </p>
          <p className="text-[#0a0a0a]/60 text-[13px] leading-relaxed">
            A true time-saving machine. It brings Tokyo and New York an hour
            closer, and at 92% of the speed of sound, it can circle the globe
            with just a single stop.
          </p>
        </div>
      </div>

      {/* Center: Plane image — last frame of sequence-2 (wireframe) */}
      <div className="flex justify-center my-8">
        <img
          src="/sequence-2/0120.jpg"
          alt="Gulfstream 650ER"
          className="h-[50vh] w-auto object-contain"
          style={{ maxHeight: '560px' }}
        />
      </div>

      {/* Bottom: Spec grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-8 max-w-3xl"
      >
        {SPECS.map((item) => (
          <div key={item.label}>
            <p className="text-[#0a0a0a]/40 text-[10px] tracking-[0.18em] uppercase mb-1">
              {item.label}
            </p>
            <p className="text-[#0a0a0a] text-[13px] font-medium leading-snug">
              {item.value}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
