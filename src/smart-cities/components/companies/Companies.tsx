'use client'
import { useTranslations } from 'next-intl'
import {
  Section,
  SectionContentArea,
  SectionDescription,
  SectionImage,
  SectionImageArea,
  SectionTitle,
  SectionTopic
} from '@/shared/components/section'

export function Companies() {
  const t = useTranslations('Companies')

  return (
    <Section id="companies" className="flex-col-reverse">
      <SectionImageArea>
        <SectionImage className="rounded-none" src={'/assets/companiesArt.jpg'} width="560" height="360" alt="" />
      </SectionImageArea>

      <SectionContentArea>
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('description')}</SectionDescription>
      </SectionContentArea>
    </Section>
  )
}
