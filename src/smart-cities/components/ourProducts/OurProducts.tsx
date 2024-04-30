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
} from '../section'

export function OurProducts() {
  const t = useTranslations('OurProducts')

  return (
    <Section id="ourProducts" className="flex-col-reverse">
      <div className="flex flex-col gap-8">
        <SectionImageArea>
          <SectionImage src={'/assets/panel.jpg'} width="560" height="360" alt="" />
        </SectionImageArea>

        <SectionImageArea>
          <SectionImage src={'/assets/graphics.png'} width="560" height="360" alt="" />
        </SectionImageArea>
      </div>

      <SectionContentArea>
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle>{t('title')}</SectionTitle>
        <ul className="pl-6 list-disc gap-16">
          <li className="text-md md:text-xl leading-10">{t('strategicData')}</li>
          <li className="text-md md:text-xl leading-10">{t('sectoralAnalysis')}</li>
          <li className="text-md md:text-xl leading-10">{t('reportAnalysis')}</li>
        </ul>
      </SectionContentArea>
    </Section>
  )
}
