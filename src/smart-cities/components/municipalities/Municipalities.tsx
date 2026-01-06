'use client'
import { useObserver } from '@/shared/hooks'
import { useTranslations } from 'next-intl'
import { useRef } from 'react'
import {
  Section,
  SectionContentArea,
  SectionDescription,
  SectionImage,
  SectionImageArea,
  SectionTitle,
  SectionTopic
} from '@/shared/components/section'

export function Municipalities() {
  const t = useTranslations('Municipalities')

  const sectionRef = useRef<any>(null)

  const isVisible = useObserver(sectionRef)

  return (
    <Section innerRef={sectionRef} id="municipalities">
      <SectionContentArea className={isVisible ? 'animate-fade-in' : 'invisible'}>
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('description')}</SectionDescription>
      </SectionContentArea>

      <SectionImageArea>
        <SectionImage
          src={'/assets/municipalitiesArt.jpg'}
          className={`${isVisible ? 'animate-fade-in' : 'opacity-0'} rounded-none`}
          width="560"
          height="360"
          alt=""
        />
      </SectionImageArea>
    </Section>
  )
}
