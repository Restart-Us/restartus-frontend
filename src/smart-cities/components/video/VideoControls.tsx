'use client'
import { useTranslations } from 'next-intl'
import { Button, ButtonProps } from '../ui/button'
import { Fragment, HtmlHTMLAttributes, RefObject, useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/smart-cities/lib/utils'

type VideoControlProps = ButtonProps & {
  videoRef: RefObject<HTMLVideoElement> | null
}

export function VideoControls({ videoRef, className, ...props }: VideoControlProps) {
  const [isPlaying, setIsPlaying] = useState(!videoRef?.current?.paused)

  useEffect(() => {
    videoRef?.current?.play()
    if (!videoRef?.current?.paused) setIsPlaying(true)
  }, [videoRef])

  const togglePlay = () => {
    if (videoRef?.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
        return setIsPlaying(true)
      }

      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const t = useTranslations('Components.Video')

  return (
    <Button
      {...props}
      onClick={togglePlay}
      className={cn('text-md flex items-center gap-2', className)}
    >
      {isPlaying ? (
        <Fragment>
          <Pause />
          <p className="hidden md:block">{t('pause')}</p>
        </Fragment>
      ) : (
        <Fragment>
          <Play />
          <p className="hidden md:block">{t('play')}</p>
        </Fragment>
      )}
    </Button>
  )
}
