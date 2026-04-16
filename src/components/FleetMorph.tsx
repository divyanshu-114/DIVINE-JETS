'use client'
import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useImageSequence } from '@/hooks/useImageSequence'

const SEQUENCE_2_FRAMES = 121

export function FleetMorph() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef    = useRef<HTMLCanvasElement>(null)

  const { images, loaded } = useImageSequence('sequence-2', SEQUENCE_2_FRAMES)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const specOpacity = useTransform(scrollYProgress, [0.35, 0.55], [0, 1])
  const specY       = useTransform(scrollYProgress, [0.35, 0.55], ['20px', '0px'])

  // Canvas fades in from 0→1 as section starts, so the sticky bg (#e5eef5) shows through first
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 1])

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
      ctx!.fillStyle = '#f0ead8'
      ctx!.fillRect(0, 0, canvas.width, canvas.height)
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
      const dw = img.naturalWidth  * scale
      const dh = img.naturalHeight * scale
      ctx!.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh)
    }

    if (images[0]) drawFrame(images[0])

    const unsub = scrollYProgress.on('change', (v) => {
      const index = Math.min(Math.floor(v * (images.length - 1)), images.length - 1)
      const img   = images[index]
      if (img) drawFrame(img)
    })

    return () => { unsub(); window.removeEventListener('resize', resize) }
  }, [loaded, images, scrollYProgress])

  return (
    <div
      ref={containerRef}
      className="relative h-[450vh]"
      id="our-fleet"
      style={{
        /* outer background matches About section end color exactly */
        background: '#e5eef5',
        marginTop: '-2px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/*
        The sticky div's own background is the About-end color.
        Canvas fades in on top of it — so there is NEVER a visible seam.
      */}
      <div
        className="sticky top-0 h-screen w-screen overflow-hidden"
        style={{ background: '#e5eef5' }}
      >

        {/* Canvas fades in from transparent, revealing image over the solid bg */}
        <motion.canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 0, opacity: canvasOpacity }}
        />

        {/* "Fly in" + "Luxury" text */}
        <div
          className="absolute bottom-12 left-0 right-0 flex items-end justify-between px-8 pointer-events-none"
          style={{ zIndex: 2 }}
        >
          <div>
            <h2
              className="font-bold leading-[0.88] text-[#0a0a0a]"
              style={{ fontSize: 'clamp(64px, 11vw, 148px)', letterSpacing: '-0.03em' }}
            >
              Fly in
            </h2>
            <p className="text-[#0a0a0a]/55 text-[15px] mt-1 leading-snug">
              Luxury<br />that moves<br />with you
            </p>
          </div>

          <h2
            className="font-bold leading-[0.88] text-[#0a0a0a]"
            style={{ fontSize: 'clamp(64px, 11vw, 148px)', letterSpacing: '-0.03em' }}
          >
            Luxury
          </h2>
        </div>

        {/* Spec label — top-right, fades in mid scroll */}
        <motion.div
          className="absolute top-14 right-8 text-right pointer-events-none"
          style={{ opacity: specOpacity, y: specY, zIndex: 2 }}
        >
          <p className="text-[#0a0a0a]/45 text-[11px] tracking-[0.2em] uppercase mb-1">Gulfstream</p>
          <p className="text-[#0a0a0a] font-semibold text-[14px] tracking-[0.12em] mb-4">650ER</p>
          <p className="text-[#0a0a0a]/60 text-[12px] leading-relaxed max-w-[260px]">
            Featuring wings designed to minimize anything that could disrupt its
            natural aerodynamic balance, and powered by high-thrust Rolls-Royce
            BR725 AI-12 engines, the Gulfstream G650 is engineered for
            exceptional range and top-end speed.
          </p>
        </motion.div>

      </div>
    </div>
  )
}
