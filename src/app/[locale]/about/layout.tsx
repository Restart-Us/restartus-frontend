import { NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'
import '../../globalsSmartCities.css'
import { Plus_Jakarta_Sans as FontSans } from 'next/font/google'
import { cn } from '@/about/lib/utils'
import { LayoutProvider } from '@/about/contexts'
import { Layout } from '@/about/components/layout'
import { Analytics } from '@/about/components/analytics'
import { plus_jakarta_sans } from '@/app/fonts'

const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans'
})

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }, { locale: 'es' }, { locale: 'zh' }]
}

export const metadata = {
  icons: {
    icon: '/assets/favicon.png'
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
          fontSans.className,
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
