'use client'
import { HtmlHTMLAttributes, RefObject } from 'react'
import { Button } from '@/shared/components/ui/button'
import { VideoControls } from '@/shared/components/video'
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from '@/shared/components/ui/dialog'
import { useLocale, useTranslations } from 'next-intl'

type HeroContentProps = HtmlHTMLAttributes<HTMLDivElement> & {
  videoRef: RefObject<HTMLVideoElement>
}

export function HeroContent({ videoRef, ...props }: HeroContentProps) {
  const t = useTranslations('Hero')
  const locale = useLocale()

  return (
    <div
      {...props}
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full px-4 md:px-8"
    >
      <div className="w-full flex flex-col items-center gap-8 md:gap-12">
        <div className="flex flex-col gap-4 text-center max-w-[95vw] md:max-w-none">
          <h1 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl pointer-events-auto font-normal leading-tight">
            {t('title').split(' ').map((word, index) => (
              <span
                key={index}
                className="inline-block animate-slide-in-up opacity-0"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: 'forwards'
                }}
              >
                {word}
                {index < t('title').split(' ').length - 1 && '\u00A0'}
              </span>
            ))}
          </h1>
        </div>
      </div>

      {/* Video controls positioned at bottom right */}
      <div className="absolute bottom-[-25vh] md:bottom-[-35vh] right-4 md:right-8 xl:right-12">
        <VideoControls videoRef={videoRef} className="rounded-none" />
      </div>
    </div>
  )
}
