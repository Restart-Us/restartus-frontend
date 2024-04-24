'use client'
import { useTranslations } from 'next-intl'
import { Section, SectionTitle } from '../section'
import Image from 'next/image'

export function Differentiates() {
  const t = useTranslations('Differentiates')

  return (
    <Section id="differentiates">
      <div className="flex flex-col gap-16 w-full">
        <SectionTitle className="text-center md:text-left">{t('title')}</SectionTitle>

        <div className="grid grid-cols-1 w-full gap-x-8 gap-y-24 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/digitalizationAI.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('digitalizationAI')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/predictiveData.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('predictiveData')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/tokens.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('tokens')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/smes.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('smes')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/professionalTraining.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('professionalTraining')}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
