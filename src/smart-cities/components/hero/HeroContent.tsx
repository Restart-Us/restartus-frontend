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
        <div className="flex flex-col gap-4 text-center w-full px-4">
          <h1
            className={`text-white ${locale === 'en' ? 'whitespace-nowrap text-[clamp(1rem,7vw,1.875rem)] ![font-family:var(--font-sans)] font-[550]' : 'text-3xl font-semibold'} sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[3.75rem] pointer-events-auto !leading-[1.2]`}
          >
            {t('title').split(' ').map((word, index, words) => {
              const mobileBreak = locale === 'en' && (word === 'modern' || word === 'with')
              const desktopBreak = locale === 'en' && word === 'markets'
              const spacingClass = mobileBreak ? 'hidden min-[1150px]:inline' : desktopBreak ? 'min-[1150px]:hidden' : undefined

              return (
                <span key={index}>
                  <span
                    className="inline-block animate-slide-in-up opacity-0"
                    style={{
                      animationDelay: `${index * 0.1}s`,
                      animationFillMode: 'forwards'
                    }}
                  >
                    {word}
                    {index < words.length - 1 && (
                      <span className={spacingClass}>{'\u00A0'}</span>
                    )}
                  </span>
                  {mobileBreak && <br className="min-[1150px]:hidden" />}
                  {desktopBreak && <br className="hidden min-[1150px]:inline" />}
                </span>
              )
            })}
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
