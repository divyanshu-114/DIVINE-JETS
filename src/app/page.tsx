'use client'
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar }        from '@/components/Navbar'
import { StickyBookCta } from '@/components/StickyBookCta'
import { HeroScroll }    from '@/components/HeroScroll'
import { AboutSection }  from '@/components/AboutSection'
import { FleetMorph }    from '@/components/FleetMorph'
import { FleetSpecs }    from '@/components/FleetSpecs'
import { Advantages }    from '@/components/Advantages'
import { GlobalSection } from '@/components/GlobalSection'
import { Footer }        from '@/components/Footer'

export default function Home() {
  const [loadProgress, setLoadProgress] = useState(0)
  const [appReady, setAppReady] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const handleProgress = useCallback((p: number) => {
    setLoadProgress(p)
    if (p >= 100) {
      setTimeout(() => setAppReady(true), 400)
    }
  }, [])

  return (
    <>
      <AnimatePresence>
        {!appReady && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white font-light text-[17px] tracking-[0.25em] mb-8">
              DIVINE JETS
            </span>
            <div className="w-48 h-px bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-white"
                animate={{ width: `${loadProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <span className="text-white/30 text-[11px] tracking-[0.15em] mt-4">
              {loadProgress}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Navbar />
        <StickyBookCta onOpen={() => setModalOpen(true)} />
        <HeroScroll onReady={handleProgress} />
        <AboutSection />
        <FleetMorph />
        <FleetSpecs />
        <Advantages />
        <GlobalSection />
        <Footer />
      </main>

      {/* Simple modal overlay */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            <motion.div
              className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-10 max-w-md w-full mx-4 z-10"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 text-white/40 hover:text-white text-xl"
              >
                ×
              </button>
              <h2 className="text-white text-2xl font-bold tracking-tight mb-2">Book the Flight</h2>
              <p className="text-white/40 text-[13px] mb-8">Our team will contact you within 24 hours.</p>

              <div className="space-y-4">
                {['Name', 'Email', 'Phone', 'Destination'].map((field) => (
                  <div key={field}>
                    <label className="text-white/40 text-[10px] tracking-[0.18em] uppercase mb-1 block">{field}</label>
                    <input
                      type={field === 'Email' ? 'email' : field === 'Phone' ? 'tel' : 'text'}
                      placeholder={field === 'Destination' ? 'City, Country...' : `${field}...`}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-[14px] placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>
                ))}
                <button className="w-full bg-white text-[#0a0a0a] font-semibold text-[14px] py-3.5 rounded-lg hover:bg-white/90 transition-colors mt-2">
                  Send Request
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
