import Analytics from '@/components/Anatytics'
import '../../../styles/theme.css'
import { NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'
import Script from 'next/script'
import { baseSource } from '@/lib/utils'
import { Metadata } from 'next'
import { generateHreflangAlternates } from '@/lib/hreflang'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }, { locale: 'es' }, { locale: 'zh' }]
}

const alternates = generateHreflangAlternates('/signup')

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
