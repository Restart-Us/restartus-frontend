'use client'
import { useLocale, useTranslations } from 'next-intl'
import {
  Section,
  SectionContentArea,
  SectionDescription,
  SectionImage,
  SectionImageArea,
  SectionTitle,
  SectionTopic
} from '@/shared/components/section'
import { Dialog, DialogContent, DialogTrigger } from '@/shared/components/ui/dialog'
import { Button } from '@/shared/components/ui/button'

export function OurProducts() {
  const t = useTranslations('OurProducts')
  const locale = useLocale()

  return (
    <Section id="ourProducts" className="flex-col-reverse">
      <div className="flex flex-col gap-8">
        <SectionImageArea>
          <SectionImage className="rounded-none" src={'/assets/panel.jpg'} width="560" height="360" alt="" />
        </SectionImageArea>

        <SectionImageArea>
          <SectionImage className="rounded-none" src={'/assets/graphics.png'} width="560" height="360" alt="" />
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

        <Dialog>
          <DialogTrigger asChild>
            <div className="md:w-9/12 md:mt-8 flex items-center">
              <Button
                className="bg-[#1E1E20] text-[white] hover:bg-[##1E1E20] hover:opacity-95 font-bold rounded-none"
                size="lg"
              >
                {t('learnAbout')}
              </Button>
            </div>
          </DialogTrigger>

          <DialogContent className="h-[50vh] w-[100vw] p-2">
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
      </SectionContentArea>
    </Section>
  )
}
