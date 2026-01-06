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
} from '../../../shared/components/section'
import { Button } from '../../../shared/components/ui/button'
import Image from 'next/image'
import { cn } from '@/shared/lib/utils'

export function SmartCities() {
  const t = useTranslations('SmartCities')

  return (
    <Section id="smartCities" className="flex-col-reverse">
      <SectionImageArea>
        <div
          className="w-full h-min max-h-[383.84px] relative cursor-pointer"
          onClick={() => window.open('https://app.restartus.org/smartcities', '_blank')}
        >
          <SectionImage src={'/assets/smart-cities.jpg'} width="560" height="360" alt="" />

          <Image
            src="/assets/artLogoRestartUs.svg"
            alt="RestartUs"
            className={cn(
              'absolute inset-0 m-auto w-[50vw] max-w-[200px] sm:max-w-[400px] min-[768px]:max-w-[200px] lg:max-w-[300px]'
            )}
            width={300}
            height={280}
          />

          <p className="absolute inset-0 flex items-center justify-center mt-[16%] text-white text-xl sm:text-3xl font-semibold min-[768px]:text-2xl lg:text-3xl">
            Smart Cities
          </p>
        </div>
      </SectionImageArea>

      <SectionContentArea>
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('description')}</SectionDescription>

        <div className="md:w-9/12 flex items-center">
          <Button
            className="bg-[#1E1E20] text-[white] hover:bg-[##1E1E20] hover:opacity-95 font-bold"
            size="lg"
            onClick={() => window.open('https://app.restartus.org/smartcities', '_blank')}
          >
            {t('learnAbout')}
          </Button>
        </div>
      </SectionContentArea>
    </Section>
  )
}
