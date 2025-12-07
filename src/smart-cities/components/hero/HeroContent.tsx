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
      className="absolute bottom-[15%] md:bottom-8 left-1/2 transform -translate-x-1/2 w-full px-4 md:px-4"
    >
      <div className="w-full flex flex-col gap-8 md:gap-16">
        <div className="flex flex-col gap-4 xl:mx-20">
          <h1 className="text-[white] text-3xl md:text-4xl lg:text-5xl pointer-events-auto font-semibold leading-tight md:max-w-screen-xl">
            {t('title')}
          </h1>
        </div>
        <div className="flex items-center justify-between w-full">
          <div></div>

          <VideoControls videoRef={videoRef} className="xl:mr-12 rounded-none" />
        </div>
      </div>
    </div>
  )
}
