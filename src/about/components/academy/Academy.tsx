'use client'
import { useObserver } from '@/shared/hooks'
import { useTranslations } from 'next-intl'
import { Button } from '../../../shared/components/ui/button'
import { useRef } from 'react'
import {
  Section,
  SectionContentArea,
  SectionDescription,
  SectionImage,
  SectionImageArea,
  SectionTitle,
  SectionTopic
} from '../../../shared/components/section'
import Image from 'next/image'
import { cn } from '@/shared/lib/utils'

export function Academy() {
  const t = useTranslations('Academy')

  const sectionRef = useRef<any>(null)

  const isVisible = useObserver(sectionRef)

  return (
    <Section innerRef={sectionRef} id="academy">
      <SectionContentArea className={isVisible ? 'animate-slide-in-up' : 'invisible'}>
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle>{t('title')}</SectionTitle>
        <SectionDescription>{t('description')}</SectionDescription>

        <div className="md:w-9/12 flex items-center">
          <Button
            className="bg-[#1E1E20] text-[white] hover:bg-[##1E1E20] hover:opacity-95 font-bold"
            size="lg"
            onClick={() => window.open('https://www.restartusacademy.org/', '_blank')}
          >
            {t('learnAbout')}
          </Button>
        </div>
      </SectionContentArea>

      <SectionImageArea>
        <div
          className="w-full h-min max-h-[383.84px] relative cursor-pointer"
          onClick={() => window.open('https://www.restartusacademy.org/', '_blank')}
        >
          <SectionImage
            src={'/assets/restartus-academy.jpg'}
            className={isVisible ? 'animate-slide-in-right' : 'invisible'}
            width="560"
            height="360"
            alt=""
          />

          <Image
            src="/assets/artLogoRestartUsAcademy.svg"
            alt="RestartUs Academy"
            className={cn(
              'absolute inset-0 m-auto w-[50vw] max-w-[200px] sm:max-w-[400px] min-[768px]:max-w-[200px] lg:max-w-[300px]',
              isVisible ? 'animate-fade-in-slow' : 'invisible'
            )}
            width={300}
            height={280}
          />
        </div>
      </SectionImageArea>
    </Section>
  )
}
