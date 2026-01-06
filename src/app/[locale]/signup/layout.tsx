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
    <html lang={locale}>
      <head>
        <meta property="og:image" content="https://app.restartus.org/restartus_share_image.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <Script id="google-tag-manager">
          {`
                (function(w,d,s,l,i){w[l] = w[l] || [];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-KVD2WH7L');
              `}
        </Script>
        <Analytics />
      </head>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
