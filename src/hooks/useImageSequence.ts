'use client'
import { useState, useEffect, useRef } from 'react'

export function useImageSequence(folder: string, totalFrames: number) {
  const images = useRef<HTMLImageElement[]>([])
  const [loaded, setLoaded] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let completed = 0
    const arr: HTMLImageElement[] = new Array(totalFrames)

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image()
      img.src = `/${folder}/${String(i).padStart(4, '0')}.jpg`

      const idx = i - 1
      arr[idx] = img

      img.onload = () => {
        completed++
        setProgress(Math.round((completed / totalFrames) * 100))
        if (completed === totalFrames) {
          images.current = arr
          setLoaded(true)
        }
      }
      img.onerror = () => {
        completed++
        if (completed === totalFrames) {
          images.current = arr
          setLoaded(true)
        }
      }
    }

    images.current = arr
  }, [folder, totalFrames])

  return { images: images.current, loaded, progress }
}
