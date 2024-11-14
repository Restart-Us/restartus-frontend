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
      className="absolute bottom-[15%] md:bottom-8 left-1/2 transform -translate-x-1/2 w-full px-4 md:px-8"
    >
      <div className="w-full flex flex-col gap-8 md:gap-16">
        <div className="flex flex-col gap-4 xl:mx-48">
          <h1 className="text-[white] text-4xl md:text-7xl pointer-events-auto md:font-medium md:max-w-screen-lg">
            {t('title')}
          </h1>
          <h2 className="hidden sm:block text-[white] text-3xl pointer-events-auto max-w-screen-lg">
            {t('subtitle')}
          </h2>
        </div>
        <div className="flex items-center justify-between w-full">
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="w-fit bg-transparent text-[white] font-bold md:text-md xl:ml-48 hover:bg-white hover:text-[#1E1E20]"
              >
                {t('learnAbout')}
              </Button>
            </DialogTrigger>

            <DialogContent className="h-[50vh] w-[100vw] p-2 rounded">
              <iframe
                src={
                  locale === 'pt'
                    ? 'https://www.youtube.com/embed/LbFO1Hv7K0c'
                    : 'https://www.youtube.com/embed/5wCQGr4XN7A'
                }
                className="w-full h-full"
                allowFullScreen
                title="RestartUs - Futuro do Trabalho para Smart Cities | Work Tech AI"
              />
            </DialogContent>
          </Dialog>

          <VideoControls videoRef={videoRef} className="xl:mr-12" />
        </div>
      </div>
    </div>
  )
}
