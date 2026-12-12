import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'

const intlRouting = {
  locales: ['en', 'pt', 'es', 'zh'],
  defaultLocale: 'en'
}
const intlMiddleware = createMiddleware(intlRouting)
const solutionIntlMiddleware = createMiddleware({ ...intlRouting, localeDetection: false })

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === '/') {
    const country = request.headers.get('x-country')

    if (country) {
      const lusophone = ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL']

      const hispanic = [
        'ES', 'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'GQ',
        'GT', 'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE'
      ]

      const sinitic = ['CN', 'HK', 'TW', 'MO']

      let targetLocale = 'en'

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

  const isNonPtRoot = /^\/(en|es|zh)\/?$/.test(pathname)

  if (isNonPtRoot) {
    const locale = pathname.split('/')[1]

    const url = request.nextUrl.clone()
    url.pathname = `/${locale}/smartcities`

    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-locale', locale)

    return NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders
      }
    })
  }

  // Keep shared solution URLs stable even for crawlers without locale cookies.
  if (/^\/(?:(?:en|pt|es|zh)\/)?smartcities\/solutions\/[^/]+\/?$/.test(pathname)) {
    return solutionIntlMiddleware(request)
  }

  return intlMiddleware(request)
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)']
}
