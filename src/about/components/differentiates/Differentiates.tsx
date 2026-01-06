'use client'
import { useTranslations } from 'next-intl'
import { Section, SectionTitle } from '../../../shared/components/section'
import Image from 'next/image'

export function Differentiates() {
  const t = useTranslations('Differentiates')

  return (
    <Section id="differentiates">
      <div className="flex flex-col w-full">
        <SectionTitle className="text-center md:text-left">{t('title')}</SectionTitle>

        <div className="mt-16 grid grid-cols-1 gap-y-16 gap-x-8 xl:gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/digitalizationAI.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold text-center">
              {t('digitalizationAI')}
            </p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/tokens.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold text-center">{t('tokens')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/smes.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold text-center">{t('smes')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/professionalTraining.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold text-center">
              {t('professionalTraining')}
            </p>
          </div>
        </div>

        {/* <div className="mt-8 flex flex-col gap-8 items-center justify-around md:flex-row md:mt-16">
          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/smes.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('smes')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image src="/assets/professionalTraining.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('professionalTraining')}</p>
          </div>
        </div> */}
      </div>
    </Section>
  )
}
