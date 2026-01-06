'use client'
import { useTranslations } from 'next-intl'
import { Section, SectionTitle } from '@/shared/components/section'
import Image from 'next/image'

export function HowItWorks() {
  const t = useTranslations('HowItWorks')

  return (
    <Section id="howItWorks">
      <div className="flex flex-col gap-5 w-full">
        <SectionTitle className="text-center md:text-left">{t('title')}</SectionTitle>

        <div
          className="mt-8 pl-10 lg:pl-0 pb-10 relative before:bg-[black] content-none before:block before:w-[9px] before:h-[9px] before:absolute before:left-[1px] lg:before:left-[40%]
        after:bg-[black] after:block after:w-[1px] after:h-[102.5%] after:absolute after:left-[5px] lg:after:left-[40.4%] after:top-[11px]
      "
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <Image
              className="rounded-none"
              src="/assets/howItWorks1.jpg"
              alt=""
              width={360}
              height={200}
            />

            <p className="text-[black] pl-2 pt-2 lg:pl-0 lg:pt-0 lg:text-lg font-semibold">
              <b>{t('titleStep1')} </b>
              {t('step1')}
            </p>
          </div>
        </div>

        <div
          className="pl-10 lg:pl-0 pb-10 relative before:bg-[black] content-none before:block before:w-[9px] before:h-[9px] before:absolute before:left-[1px] lg:before:left-[40%]
        after:bg-[black] after:block after:w-[1px] after:h-[102.5%] after:absolute after:left-[5px] lg:after:left-[40.4%] after:top-[11px]
      "
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <Image
              className="rounded-none"
              src="/assets/howItWorks2.jpg"
              alt=""
              width={360}
              height={200}
            />

            <p className="text-[black] pl-2 pt-2 lg:pl-0 lg:pt-0 lg:text-lg font-semibold">
              <b>{t('titleStep2')} </b>
              {t('step2')}
            </p>
          </div>
        </div>

        <div
          className="pl-10 lg:pl-0 pb-10 relative before:bg-[black] content-none before:block before:w-[9px] before:h-[9px] before:absolute before:left-[1px] lg:before:left-[40%]
        after:bg-[black] after:block after:w-[1px] after:h-[102.5%] after:absolute after:left-[5px] lg:after:left-[40.4%] after:top-[11px]
      "
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <Image
              className="rounded-none"
              src="/assets/howItWorks3.jpg"
              alt=""
              width={360}
              height={200}
            />

            <p className="text-[black] pl-2 pt-2 lg:pl-0 lg:pt-0 lg:text-lg font-semibold">
              <b>{t('titleStep3')} </b>
              {t('step3')}
            </p>
          </div>
        </div>

        <div className="pl-10 lg:pl-0 relative before:bg-[black] content-none before:block before:w-[9px] before:h-[9px] before:absolute before:left-[1px] lg:before:left-[40%]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <Image
              className="rounded-none"
              src="/assets/howItWorks4.jpg"
              alt=""
              width={360}
              height={200}
            />

            <p className="text-[black] pl-2 pt-2 lg:pl-0 lg:pt-0 lg:text-lg font-semibold">
              <b>{t('titleStep4')} </b>
              {t('step4')}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
