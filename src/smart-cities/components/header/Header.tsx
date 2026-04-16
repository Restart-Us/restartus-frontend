'use client'
import { plus_jakarta_sans } from '@/app/fonts'
import { LayoutContext } from '@/smart-cities/contexts'
import { cn } from '@/shared/lib/utils'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from 'next-intl/client'
import Image from 'next/image'
import { HtmlHTMLAttributes, useContext } from 'react'
import { LanguageSheet } from '@/shared/components/language'
import { Button } from '@/shared/components/ui/button'
import Link from 'next-intl/link'

export function Header({ className, ...props }: HtmlHTMLAttributes<HTMLElement>) {
  const [locale, t] = [useLocale(), useTranslations('Header')]
  const pathname = usePathname()

  const { toggleMobileMenu } = useContext(LayoutContext)

  const handleNavigation = (id: string) => {
    const currentPath = window.location.pathname
    // The home page is served via middleware rewrite: /en → /en/smartcities
    // So the browser URL is /en, /es or /zh (never /smartcities)
    const isHomePage = /^\/(en|es|zh)\/?$/.test(currentPath)
    if (isHomePage) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = `/${locale}/smartcities#${id}`
    }
  }

  const navItemClass = `text-[white] hover:underline hidden min-[1150px]:flex text-[15px] font-semibold ${plus_jakarta_sans.className}`

  return (
    <header
      {...props}
      className={cn('w-full py-4 px-4 md:px-8 flex items-center justify-center', className)}
    >
      <nav className="w-full flex items-center justify-between xl:mx-12">
        <div className="flex items-center gap-4">
          <Link href="/smartcities">
            <Image
              src="/assets/logo.svg"
              alt="RestartUs"
              className="w-[28vw] h-[38px] md:max-[218px] md:max-w-[230px] pb-2 md:ml-[-20px] rounded-none cursor-pointer"
              width={218}
              height={38}
            />
          </Link>

          <Button
            variant="link"
            className={navItemClass}
            onClick={() => handleNavigation('solutions')}
          >
            {t('navSolutions')}
          </Button>

          <Button
            variant="link"
            className={navItemClass}
            onClick={() => handleNavigation('jobmod')}
          >
            {t('navJobMod')}
          </Button>

          <Button
            variant="link"
            className={navItemClass}
            onClick={() => handleNavigation('cases')}
          >
            {t('navCases')}
          </Button>

          <Link href="/vision">
            <Button variant="link" className={navItemClass}>
              {t('navVision')}
            </Button>
          </Link>

          <Button
            variant="link"
            className={navItemClass}
            onClick={() => handleNavigation('contact')}
          >
            {t('contact')}
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <LanguageSheet
            to={pathname}
            buttonProps={{
              className: 'hidden min-[1150px]:flex text-[white] text-sm'
            }}
          />
        </div>

        <button className="min-[1150px]:hidden text-sm text-[white]" onClick={toggleMobileMenu}>
          {t('menu')}
        </button>
      </nav>
    </header>
  )
}
