import { plus_jakarta_sans, google_sans, heading_google_sans } from '@/app/fonts'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { AppProviders } from '@/components/app-providers'
import { generateHreflangAlternates } from '@/lib/hreflang'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

// Generate hreflang alternates for homepage
const alternates = generateHreflangAlternates('/')

export const metadata: Metadata = {
  title:
    'RestartUs: The One-Stop Solution Portal &#8211; RestartUs Portugal: entre e comece a evoluir',
  description: '',
  metadataBase: new URL('https://restartus.org'),
  alternates: {
    canonical: alternates.canonical,
    languages: alternates.languages
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700&display=swap"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <Script
          id="googletmanager"
          dangerouslySetInnerHTML={{
            __html: `
                (function(w,d,s,l,i){w[l] = w[l] || [];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-KVD2WH7L');
              `
          }}
        />
      </head>
      <body className={`${google_sans.variable} ${google_sans.className} ${plus_jakarta_sans.variable} ${heading_google_sans.variable} antialiased`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KVD2WH7L"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}