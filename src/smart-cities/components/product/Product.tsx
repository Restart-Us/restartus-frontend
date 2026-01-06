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

export function Product() {
  const t = useTranslations('Product')

  const sectionRef = useRef<any>(null)

  const isVisible = useObserver(sectionRef)

  return (
    <Section innerRef={sectionRef} id="product">
      <SectionContentArea className={isVisible ? 'animate-slide-in-up' : 'invisible'}>
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('description')}</SectionDescription>
      </SectionContentArea>

      <SectionImageArea>
        <SectionImage
          src={'/assets/product.jpg'}
          className={`${isVisible ? 'animate-slide-in-left' : 'invisible'} rounded-none`}
          width="560"
          height="360"
          alt=""
        />
      </SectionImageArea>
    </Section>
  )
}
