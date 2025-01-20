import Analytics from '@/components/Anatytics'
import { NextIntlClientProvider } from 'next-intl'
import { Plus_Jakarta_Sans as FontSans } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../../../styles/theme.css'

const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans'
})

export const runtime = 'edge';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }]
}

export const metadata = {
  icons: {
    icon: '/assets/favicon.ico'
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
        <meta name="robots" content="noindex" />

        <meta property="og:image" content="https://app.restartus.org/restartus_share_image.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <Analytics />
      </head>
      <body className={fontSans.className}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
