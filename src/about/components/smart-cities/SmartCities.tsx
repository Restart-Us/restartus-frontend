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
import { Button } from '../ui/button'

export function SmartCities() {
  const t = useTranslations('SmartCities')

  return (
    <Section id="smartCities" className="flex-col-reverse">
      <SectionImageArea>
        <SectionImage src={'/assets/companiesArt.jpg'} width="560" height="360" alt="" />
      </SectionImageArea>

      <SectionContentArea>
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('description')}</SectionDescription>

        <div className="md:w-9/12 flex items-center">
          <Button
            className="bg-[#1E1E20] text-[white] hover:bg-[##1E1E20] hover:opacity-95 font-bold"
            size="lg"
            onClick={() => window.open('https://app.restartus.org/pt/smartcities', '_blank')}
          >
            {t('learnAbout')}
          </Button>
        </div>
      </SectionContentArea>
    </Section>
  )
}
