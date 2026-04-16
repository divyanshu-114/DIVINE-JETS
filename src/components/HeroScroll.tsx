'use client'
import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useImageSequence } from '@/hooks/useImageSequence'

const SEQUENCE_1_FRAMES = 121

interface Props {
  onReady?: (progress: number) => void
}

export function HeroScroll({ onReady }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef    = useRef<HTMLCanvasElement>(null)

  const { images, loaded, progress } = useImageSequence('sequence-1', SEQUENCE_1_FRAMES)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const textOpacity      = useTransform(scrollYProgress, [0, 0.12], [1, 0])
  const textY            = useTransform(scrollYProgress, [0, 0.15], ['0%', '-6%'])
  const windowScale      = useTransform(scrollYProgress, [0, 0.40], [1, 4.5])
  const windowOpacity    = useTransform(scrollYProgress, [0.30, 0.42], [1, 0])
  const vignetteOpacity  = useTransform(scrollYProgress, [0, 0.38], [1, 0])
  const aboutOpacity     = useTransform(scrollYProgress, [0.82, 0.95], [0, 1])
  const aboutY           = useTransform(scrollYProgress, [0.82, 0.95], ['30px', '0px'])
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0])

  // Bottom fade bridges hero canvas → About section sky-blue (#7fb3d3)
  const bottomFadeOpacity = useTransform(scrollYProgress, [0.80, 1.0], [0, 1])

  useEffect(() => {
    if (onReady) onReady(progress)
  }, [progress, onReady])

  useEffect(() => {
    if (!loaded || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    if (!ctx) return

    function resize() {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    function drawFrame(img: HTMLImageElement) {
      if (!img?.complete || !img.naturalWidth) return
      const sw = img.naturalWidth
      const sh = img.naturalHeight
      const scale = Math.max(canvas.width / sw, canvas.height / sh)
      const dw = sw * scale
      const dh = sh * scale
      const dx = (canvas.width  - dw) / 2
      const dy = (canvas.height - dh) / 2
      ctx!.clearRect(0, 0, canvas.width, canvas.height)
      ctx!.drawImage(img, dx, dy, dw, dh)
    }

    // Draw first frame immediately
    if (images[0]) drawFrame(images[0])

    const unsub = scrollYProgress.on('change', (v) => {
      const index = Math.min(Math.floor(v * (images.length - 1)), images.length - 1)
      const img = images[index]
      if (img) drawFrame(img)
    })

    return () => {
      unsub()
      window.removeEventListener('resize', resize)
    }
  }, [loaded, images, scrollYProgress])

  return (
    <div ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen w-screen overflow-hidden">

        {/* Layer 1: Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 0 }}
        />

        {/* Layer 2: Brown vignette */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: vignetteOpacity, zIndex: 1 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 55% 65% at 50% 50%,
                transparent 0%,
                transparent 30%,
                rgba(62, 50, 35, 0.55) 55%,
                rgba(40, 30, 18, 0.92) 75%,
                rgba(25, 18, 8, 0.98) 100%
              )`,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg,
                rgba(78, 62, 42, 0.4) 0%,
                transparent 35%,
                transparent 65%,
                rgba(55, 42, 25, 0.3) 100%
              )`,
            }}
          />
        </motion.div>

        {/* Layer 3: Oval window frame */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ scale: windowScale, opacity: windowOpacity, zIndex: 2 }}
        >
          <div
            style={{
              width: '340px',
              height: '430px',
              borderRadius: '50% 50% 46% 46% / 42% 42% 58% 58%',
              boxShadow: `
                0 0 0 22px rgba(210, 195, 172, 0.95),
                0 0 0 32px rgba(170, 155, 130, 0.85),
                0 0 0 38px rgba(130, 115, 90, 0.6),
                inset 0 3px 16px rgba(255,255,255,0.2),
                inset 0 -2px 8px rgba(0,0,0,0.15),
                0 30px 90px rgba(0,0,0,0.5)
              `,
              overflow: 'hidden',
              position: 'relative',
              background: 'transparent',
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="text-white/40 tracking-[0.35em] font-light select-none"
                style={{ fontSize: '15px' }}
              >
                Divine Jets
              </span>
            </div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(160deg, rgba(255,255,255,0.06) 0%, transparent 40%)',
              }}
            />
          </div>
        </motion.div>

        {/* Layer 4: Hero text overlays */}
        <motion.div
          className="absolute inset-0 px-8 pt-16 pb-12 flex flex-col justify-between pointer-events-none"
          style={{ opacity: textOpacity, y: textY, zIndex: 3 }}
        >
          <div className="self-start max-w-[45%]">
            <h1
              className="text-white font-bold leading-[0.90]"
              style={{ fontSize: 'clamp(52px, 7.5vw, 108px)', letterSpacing: '-0.025em' }}
            >
              We are<br />movement
            </h1>
          </div>

          <div className="flex items-end justify-between">
            <div className="max-w-[260px]">
              <p
                className="text-white font-semibold leading-tight mb-3"
                style={{ fontSize: 'clamp(17px, 2.2vw, 24px)' }}
              >
                Your<br />freedom to<br />enjoy life
              </p>
              <div className="w-7 h-px bg-white/50 mb-3" />
              <p className="text-white/65 text-[12px] leading-relaxed">
                Every flight is designed around your comfort,
                time, and ambitions — so you can focus on
                what truly matters, while we take care of
                everything else.
              </p>
            </div>

            <div className="max-w-[45%] text-right self-end">
              <h2
                className="text-white font-bold leading-[0.90] text-right"
                style={{ fontSize: 'clamp(48px, 7vw, 100px)', letterSpacing: '-0.025em' }}
              >
                We are<br />distinction
              </h2>
            </div>
          </div>
        </motion.div>

        {/* Layer 5: Scroll indicator */}
        <motion.div
          className="absolute bottom-6 right-8 flex items-center gap-8 pointer-events-none"
          style={{ opacity: scrollHintOpacity, zIndex: 3 }}
        >
          <div className="flex items-center gap-2">
            <span className="text-white/40 text-[11px]">↓</span>
            <span className="text-white/50 text-[11px] tracking-[0.18em] uppercase">Scroll Down</span>
          </div>
          <div className="w-24 h-px bg-white/20" />
          <span className="text-white/50 text-[11px] tracking-[0.18em] uppercase">To Start The Journey</span>
        </motion.div>

        {/* Layer 6b: Bottom gradient bridge → About section sky-blue */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
          style={{ opacity: bottomFadeOpacity, zIndex: 4 }}
        >
          <div
            className="w-full h-full"
            style={{
              background: 'linear-gradient(to bottom, transparent 0%, rgba(127,179,211,0.6) 60%, #7fb3d3 100%)',
            }}
          />
        </motion.div>

        {/* Layer 6: About statement fades in at end */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 px-8 pb-16 pointer-events-none"
          style={{ opacity: aboutOpacity, y: aboutY, zIndex: 3 }}
        >
          <p
            className="text-white font-bold leading-[0.92]"
            style={{ fontSize: 'clamp(26px, 4vw, 60px)', letterSpacing: '-0.02em', maxWidth: '85vw' }}
          >
            Divine Jets<sup style={{ fontSize: '0.45em', verticalAlign: 'super' }}>®</sup>
            {' '}is a private aviation operator<br />
            with over 5,000 missions completed<br />
            across 150+ countries.
          </p>
        </motion.div>

      </div>
    </div>
  )
}
