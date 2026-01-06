'use client'
import { useTranslations } from 'next-intl'
import { Section, SectionTitle, SectionTopic } from '../../../shared/components/section'

export function TechSolution() {
  const t = useTranslations('TechSolution')

  return (
    <Section id="techSolution" className="flex-col-reverse">
      <div className="flex flex-col w-full">
        <SectionTopic>{t('topic')}</SectionTopic>
        <SectionTitle className="mt-4 md:max-w-full lg:max-w-[432px]">{t('title')}</SectionTitle>

        <div className="w-full flex flex-col gap-8 mx-auto mt-8 lg:flex-row lg:justify-between">
          <div className="flex flex-col gap-4">
            <p className="text-[#000] font-bold text-2xl md:text-4xl md:font-bold ">5x</p>
            <p className="text-[#5B6987] text-xl">{t('practical')}</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-[#000] font-bold text-2xl md:text-4xl md:font-bold">8x</p>
            <p className="text-[#5B6987] text-xl">{t('faster')}</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-[#000] font-bold text-2xl md:text-4xl md:font-bold ">{`< 1 ${t(
              'second'
            )}`}</p>
            <p className="text-[#5B6987] text-xl">{t('deliver')}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
