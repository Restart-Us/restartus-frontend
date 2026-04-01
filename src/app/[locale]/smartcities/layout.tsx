import { NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'
import '../../globalsSmartCities.css'
import { LayoutProvider } from '@/smart-cities/contexts'
import { Layout } from '@/smart-cities/components/layout'
import { Analytics } from '@/shared/components/analytics'
import { baseSource } from '@/lib/utils'
import { generateHreflangAlternates } from '@/lib/hreflang'
import { Metadata } from 'next'
import { loadMessages } from '@/lib/loadMessages'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }, { locale: 'es' }, { locale: 'zh' }]
}

const alternates = generateHreflangAlternates('/smartcities')

export const metadata: Metadata = {
  icons: {
    icon: baseSource + '/assets/favicon.png'
  },
  metadataBase: new URL('https://restartus.org'),
  openGraph: {
    images: [{ url: 'https://app.restartus.org/restartus_share_image.png', width: 1200, height: 630, type: 'image/png' }],
  },
  alternates: {
    canonical: alternates.canonical,
    languages: alternates.languages
  }
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode
  params: any
}) {
  const messages = await loadMessages(locale)

  return (
    <>
      <Analytics />
      <NextIntlClientProvider locale={locale} messages={messages}>
        <LayoutProvider>
          <Layout>{children}</Layout>
        </LayoutProvider>
      </NextIntlClientProvider>
    </>
  )
}
