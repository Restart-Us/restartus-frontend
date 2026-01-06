'use client'
import { useRef } from 'react'
import { HeroContent, HeroWrapper } from '.'
import { Header } from '../header'

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <HeroWrapper videoRef={videoRef}>
      <Header className="absolute top-0 left-0" />
      <HeroContent videoRef={videoRef} />
    </HeroWrapper>
  )
}
