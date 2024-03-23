import Analytics from '@/components/Anatytics';
import '../../styles/theme.css'
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import Script from 'next/script';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }];
}

export const metadata = {
  icons: {
    icon: '/assets/favicon.png',
  },
};

export default async function LocaleLayout({ children, params: { locale } }: {
  children: React.ReactNode,
  params: any
}) {
  let messages;

  try {
    messages = (await import(`../../messages/${locale}.json`)).default;
  } catch (error) {
    notFound();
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
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}