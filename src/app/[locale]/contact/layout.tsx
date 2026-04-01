import { Analytics } from '@/shared/components/analytics'
import { cn } from '@/shared/lib/utils'
import { NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'
import '../../globalsSmartCities.css'
import { Toaster } from '@/shared/components/ui/toaster'
import { baseSource } from '@/lib/utils'
import { Metadata } from 'next'
import { generateHreflangAlternates } from '@/lib/hreflang'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }, { locale: 'es' }, { locale: 'zh' }]
}
const alternates = generateHreflangAlternates('/contact')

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
  let messages

  try {
    messages = (await import(`../../../contact/messages/${locale}.json`)).default
  } catch (error) {
    notFound()
  }

  return (
    <>
      <Analytics />
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
        <Toaster />
      </NextIntlClientProvider>
    </>
  )
}
