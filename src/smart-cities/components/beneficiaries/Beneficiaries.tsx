'use client'
import { Section, SectionTitle } from '@/shared/components/section'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

export function Beneficiaries() {
  const t = useTranslations('Beneficiaries')

  return (
    <Section id="beneficiaries">
      <div className="flex flex-col gap-16 w-full">
        <SectionTitle className="text-center md:text-left">{t('title')}</SectionTitle>

        <div className="flex flex-col w-full items-center gap-16 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4 items-center">
            <Image className="rounded-none" src="/assets/workers.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('workers')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image className="rounded-none" src="/assets/companies.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('companies')}</p>
          </div>

          <div className="flex flex-col gap-4 items-center">
            <Image className="rounded-none" src="/assets/municipalities.png" alt="" height={64} width={64} />

            <p className="text-[black] text-xl font-semibold">{t('municipalities')}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
