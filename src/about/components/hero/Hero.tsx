'use client'
import { useRef } from 'react'
import { HeroContent, HeroWrapper } from '.'
import { Header } from '../header'
import { plus_jakarta_sans } from '@/app/fonts'

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <HeroWrapper videoRef={videoRef}>
      <Header className={`absolute top-0 left-0 ${plus_jakarta_sans.className}`} />
      <HeroContent videoRef={videoRef} />
    </HeroWrapper>
  )
}
