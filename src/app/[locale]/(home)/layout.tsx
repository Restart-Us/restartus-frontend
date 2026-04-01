import Analytics from '@/components/Anatytics'
import { NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'
import '../../../styles/theme.css'
import { baseSource } from '@/lib/utils'
import { generateHreflangAlternates } from '@/lib/hreflang'
import { Metadata } from 'next'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }]
}

const alternates = generateHreflangAlternates('/')

export const metadata: Metadata = {
  icons: {
    icon: baseSource + '/assets/favicon.ico'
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
  let messages

  try {
    messages = (await import(`../../../messages/${locale}.json`)).default
  } catch (error) {
    notFound()
  }

  return (
    <>
      <Analytics />
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </>
  )
}
