import { useLocale, useTranslations } from 'next-intl'
import { HtmlHTMLAttributes, RefObject } from 'react'

type HeroWrapperProps = HtmlHTMLAttributes<HTMLElement> & {
  videoRef: RefObject<HTMLVideoElement>
}

export function HeroWrapper({ children, videoRef, ...props }: HeroWrapperProps) {
  const t = useTranslations('Hero')

  const locale = useLocale()

  return (
    <section {...props} className="w-full h-screen relative">
      <video
        ref={videoRef}
        className="w-full h-full object-cover brightness-50"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={`/videos/${locale === 'en' ? 'hero1' : 'hero2'}.mp4`} type="video/mp4" />
        {t('videoIsNotSupported')}
      </video>

      {children}
    </section>
  )
}
