"use client"
import { baseSource } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { HtmlHTMLAttributes, RefObject, useEffect, useRef, useState } from 'react'

type HeroWrapperProps = HtmlHTMLAttributes<HTMLElement> & {
  videoRef: RefObject<HTMLVideoElement>
}

const VIDEOS = [
  'smart-hero-1',
  'smart-hero-2',
  'smart-hero-3',
  'smart-hero-4',
  'smart-hero-5',
  'smart-hero-6'
]

export function HeroWrapper({ children, videoRef, ...props }: HeroWrapperProps) {
  const t = useTranslations('Hero')
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        setCurrentVideoIndex(prev => (prev + 1) % VIDEOS.length)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused])

  // Sync the external videoRef with the currently active video
  useEffect(() => {
    if (videoRef && videoRefs.current[currentVideoIndex]) {
      // We cast to any or MutableRefObject because standard RefObject is readonly in types, 
      // but React allows mutation. This ensures VideoControls controls the active video.
      (videoRef as any).current = videoRefs.current[currentVideoIndex]
    }
  }, [currentVideoIndex, videoRef])

  return (
    <section {...props} className="w-full h-screen relative overflow-hidden bg-black">
      {VIDEOS.map((videoName, index) => (
        <video
          key={videoName}
          ref={el => {
            videoRefs.current[index] = el
          }}
          className={`absolute top-0 left-0 w-full h-full object-cover brightness-50 transition-opacity duration-1000 ${index === currentVideoIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onPlay={() => setIsPaused(false)}
          onPause={() => setIsPaused(true)}
        >
          <source src={`${baseSource}/videos/${videoName}.mp4`} type="video/mp4" />
        </video>
      ))}

      {/* Gradient overlay to indicate scroll */}
      <div className="absolute bottom-0 left-0 w-full h-[10vh] bg-gradient-to-t from-white to-transparent z-[15] pointer-events-none" />

      <div className="relative z-20 w-full h-full">{children}</div>
    </section>
  )
}
