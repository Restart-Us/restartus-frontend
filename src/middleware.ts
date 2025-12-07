import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'

const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'pt', 'es', 'zh'],

  // If this locale is matched, pathnames work without a prefix (e.g. `/about`)
  defaultLocale: 'en'
})

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Vercel GeoIP Redirection for Root Path
  // Only applies to the exact root '/' to determine the default experience
  if (pathname === '/') {
    const country = request.headers.get('x-vercel-ip-country')

    if (country) {
      // Lusophone Countries (PT)
      const lusophone = ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL']

      // Hispanic Countries (ES)
      const hispanic = [
        'ES', 'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'GQ',
        'GT', 'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE'
      ]

      // Sinitic Regions (ZH)
      const sinitic = ['CN', 'HK', 'TW', 'MO']

      let targetLocale = 'en' // Default to English/Smart Cities

      if (lusophone.includes(country)) {
        targetLocale = 'pt'
      } else if (hispanic.includes(country)) {
        targetLocale = 'es'
      } else if (sinitic.includes(country)) {
        targetLocale = 'zh'
      }

      return NextResponse.redirect(new URL(`/${targetLocale}`, request.url))
    }
  }

  // Check if the path is one of the non-PT locales (root only)
  // Matches: /en, /es, /zh (optional trailing slash)
  // Does NOT match: /pt, /en/about, /
  const isNonPtRoot = /^\/(en|es|zh)\/?$/.test(pathname)

  if (isNonPtRoot) {
    // Extract locale from path
    const locale = pathname.split('/')[1]

    // Rewrite to the about page for that locale
    // This serves the About content while keeping the URL as /en, /es, or /zh
    const url = request.nextUrl.clone()
    url.pathname = `/${locale}/smartcities`
    return NextResponse.rewrite(url)
  }

  return intlMiddleware(request)
}

export const config = {
  // Skip all paths that should not be internationalized. This example skips the
  // folders "api", "_next" and all files with an extension (e.g. favicon.ico)
  matcher: ['/((?!api|_next|.*\\..*).*)']
}
