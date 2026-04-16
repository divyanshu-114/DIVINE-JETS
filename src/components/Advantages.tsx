'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ITEMS = [
  {
    title: 'Pets',
    body: 'Traveling with pets on a private jet means comfort and peace of mind for both owners and their companions. Our dedicated team ensures seamless arrangements, from documentation and safety to onboard care, so that your pet enjoys the same level of attention and luxury as you do. Every detail is managed to create a stress-free and enjoyable journey for everyone on board.',
    image: '/sequence-1/0001.jpg',
  },
  {
    title: '24/7 availability',
    body: "Departure on your schedule, not ours. Our operations team is available around the clock to arrange, modify, or dispatch flights at a moment's notice — because exceptional service doesn't operate on business hours.",
    image: '/sequence-1/0030.jpg',
  },
  {
    title: 'Onboard services',
    body: 'Every detail of your cabin experience is curated to your preferences. Bespoke catering, hand-selected wines, in-flight entertainment, and personalized arrangements — all prepared before you step aboard.',
    image: '/sequence-1/0060.jpg',
  },
  {
    title: 'Efficient',
    body: 'Private terminals mean no queues, no delays, no compromise. From curbside to cruising altitude in under 20 minutes, with global fleet positioning ensuring minimal wait time wherever you are.',
    image: '/sequence-1/0090.jpg',
  },
]

function LiveClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      // New Delhi timezone UTC+5:30
      const dubaiTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }))
      const h = String(dubaiTime.getHours()).padStart(2, '0')
      const m = String(dubaiTime.getMinutes()).padStart(2, '0')
      setTime(`${h}:${m}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="font-bold text-[22px] tracking-wide text-[#0a0a0a]">{time}</span>
}

export function Advantages() {
  const [open, setOpen] = useState(0)

  return (
    <section id="advantages" className="relative bg-[#f5f0e8]">
      <div className="flex min-h-screen">

        {/* LEFT: Accordion */}
        <div className="w-full md:w-[58%] px-8 pt-12 pb-0 flex flex-col">
          <p className="text-[#0a0a0a]/40 text-[10px] tracking-[0.22em] uppercase mb-10">
            A Better Way To Fly
          </p>

          <div className="flex-1">
            {ITEMS.map((item, i) => (
              <div key={item.title} className="border-t border-[#0a0a0a]/10">
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                >
                  <span
                    className="font-bold text-[#0a0a0a] leading-none"
                    style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', letterSpacing: '-0.02em' }}
                  >
                    {item.title}
                  </span>
                  <span className="text-[#0a0a0a]/50 text-[22px] w-7 h-7 flex items-center justify-center flex-shrink-0">
                    {open === i ? '−' : '+'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="text-[#0a0a0a]/55 text-[13px] leading-relaxed pb-7 max-w-[400px]">
                        {item.body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <div className="border-t border-[#0a0a0a]/10" />
          </div>

          {/* Bottom stats bar */}
          <div className="flex items-end justify-between py-5 border-t border-[#0a0a0a]/10">
            <div>
              <p className="text-[#0a0a0a]/40 text-[10px] tracking-[0.18em] uppercase">Countries Supported</p>
              <p className="text-[#0a0a0a] font-semibold text-[15px]">174</p>
            </div>
            <div>
              <p className="text-[#0a0a0a]/40 text-[10px] tracking-[0.18em] uppercase">Based In</p>
              <p className="text-[#0a0a0a] font-semibold text-[15px]">New Delhi, India</p>
            </div>
            <div className="text-right">
              <p className="text-[#0a0a0a]/40 text-[10px] tracking-[0.18em] uppercase mb-1">Local Time</p>
              <LiveClock />
            </div>
          </div>
        </div>

        {/* RIGHT: Sticky image panel */}
        <div className="hidden md:block w-[42%] sticky top-0 h-screen overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={open}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              <img
                src={ITEMS[Math.max(open, 0)]?.image}
                alt={ITEMS[Math.max(open, 0)]?.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}
