'use client'
import { useObserver } from '@/about/hooks'
import { useTranslations } from 'next-intl'
import { Button } from '../ui/button'
import { useRef } from 'react'
import {
  Section,
  SectionContentArea,
  SectionDescription,
  SectionImage,
  SectionImageArea,
  SectionTitle,
  SectionTopic
} from '../section'
import Image from 'next/image'
import { cn } from '@/about/lib/utils'

export function Restartus() {
  const t = useTranslations('Restartus')

  const sectionRef = useRef<any>(null)

  const isVisible = useObserver(sectionRef)

  return (
    <Section innerRef={sectionRef} id="restartus">
      <SectionContentArea className={isVisible ? 'animate-slide-in-up' : 'invisible'}>
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('description')}</SectionDescription>
      </SectionContentArea>

      <SectionImageArea>
        <SectionImage
          src={'/assets/workersArt.png'}
          className={isVisible ? 'animate-slide-in-left' : 'invisible'}
          width="560"
          height="360"
          alt=""
        />
      </SectionImageArea>
    </Section>
  )
}
