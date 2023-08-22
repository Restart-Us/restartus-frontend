import '../../styles/theme.css'
import {NextIntlClientProvider} from 'next-intl';
import {notFound} from 'next/navigation';
 
export function generateStaticParams() {
  return [{locale: 'en'}, {locale: 'pt'}];
}
 
export const metadata = {
  icons: {
    icon: '/assets/favicon.png',
  },
};

export default async function LocaleLayout({children, params: {locale}}: {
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
      <body> 
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}