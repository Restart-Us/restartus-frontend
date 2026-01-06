import { NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'
import '../../globalsSmartCities.css'
import { cn } from '@/shared/lib/utils'
import { LayoutProvider } from '@/about/contexts'
import { Layout } from '@/about/components/layout'
import { Analytics } from '@/shared/components/analytics'
import { plus_jakarta_sans } from '@/app/fonts'
import { baseSource } from '@/lib/utils'
import { generateHreflangAlternates } from '@/lib/hreflang'
import { Metadata } from 'next'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }, { locale: 'es' }, { locale: 'zh' }]
}

const alternates = generateHreflangAlternates('/about')

export const metadata: Metadata = {
  icons: {
    icon: baseSource + '/assets/favicon.png'
  },
  metadataBase: new URL('https://restartus.org'),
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
    messages = (await import(`../../../about/messages/${locale}.json`)).default
  } catch (error) {
    notFound()
  }

  return (
    <html lang={locale}>
      <head>
        <meta property="og:image" content="https://app.restartus.org/restartus_share_image.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <Analytics />
      </head>

      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          plus_jakarta_sans.className
        )}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <LayoutProvider>
            <Layout>{children}</Layout>
          </LayoutProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}