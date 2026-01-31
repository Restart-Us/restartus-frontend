'use client'
import { plus_jakarta_sans } from '@/app/fonts'
import { LayoutContext } from '@/smart-cities/contexts'
import { cn } from '@/shared/lib/utils'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from 'next-intl/client' // Import usePathname
import Image from 'next/image'
import { HtmlHTMLAttributes, useContext } from 'react'
import { LanguageSheet } from '@/shared/components/language'
import { Button } from '@/shared/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover'
import Link from 'next/link'

export function Header({ className, ...props }: HtmlHTMLAttributes<HTMLElement>) {
  const [locale, t] = [useLocale(), useTranslations('Header')]
  const pathname = usePathname() // Get current pathname
  const router = useRouter()

  const { toggleMobileMenu } = useContext(LayoutContext)

  const handleNavigation = (id: string) => {
    // Check if we are on the homepage (either root "/" or "/[locale]")
    // Assuming pathname includes locale, e.g. "/en", "/pt"
    const isHomePage = pathname === `/${locale}` || pathname === `/${locale}/` || pathname === '/'

    if (isHomePage) {
      const solutionElement = window.document.getElementById(id)
      solutionElement?.scrollIntoView({ behavior: 'smooth' })
    } else {
      router.push(`/${locale}/#${id}`)
    }
  }

  return (
    <header
      {...props}
      className={cn('w-full py-4 px-4 md:px-8 flex items-center justify-center', className)}
    >
      <nav className="w-full flex items-center justify-between xl:mx-12">
        <div className="flex items-center gap-4">
          <Link href={`/${locale}`}>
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
            className={`text-[white] hover:underline hidden min-[1150px]:flex ${plus_jakarta_sans.className}`}
            onClick={() => handleNavigation('product')}
          >
            {t('product')}
          </Button>

          <Button
            variant="link"
            className="text-[white] hover:underline hidden min-[1150px]:flex"
            onClick={() => handleNavigation('differentiates')}
          >
            {t('differentiates')}
          </Button>

          <Button
            variant="link"
            className="text-[white] hover:underline hidden min-[1150px]:flex"
            onClick={() => handleNavigation('ourProducts')}
          >
            {t('ourProducts')}
          </Button>

          <Button
            variant="link"
            className="text-[white] hover:underline hidden min-[1150px]:flex"
            onClick={() => handleNavigation('techSolution')}
          >
            {t('techSolution')}
          </Button>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="link"
                className="text-[white] hover:underline hidden min-[1150px]:flex"
              >
                {t('beneficiaries')}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="p-0 flex flex-col bg-[black] rounded-none">
              <Button
                className="bg-[#18181B] text-[#fff] hover:opacity-75 border-none hover:bg-[#18181b] rounded-none"
                onClick={() => handleNavigation('workers')}
              >
                {t('workers')}
              </Button>
              <Button
                className="bg-[#18181B] text-[#fff] hover:opacity-75 border-none hover:bg-[#18181b] rounded-none"
                onClick={() => handleNavigation('companies')}
              >
                {t('companies')}
              </Button>
              <Button
                className="bg-[#18181B] text-[#fff] hover:opacity-75 border-none hover:bg-[#18181b] rounded-none"
                onClick={() => handleNavigation('municipalities')}
              >
                {t('municipalities')}
              </Button>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex items-center gap-4">
          <LanguageSheet
            to={pathname}
            buttonProps={{
              className: 'hidden min-[1150px]:flex text-[white] text-sm'
            }}
          />

          <Link href="/contact">
            <Button
              className={`hidden text-[white] bg-[#1E1E20] hover:bg-[##1E1E20] hover:opacity-95 min-[1150px]:block rounded-none ${plus_jakarta_sans.className}`}
            >
              {t('contact')}
            </Button>
          </Link>
        </div>

        <button className="min-[1150px]:hidden text-sm text-[white]" onClick={toggleMobileMenu}>
          {t('menu')}
        </button>
      </nav>
    </header>
  )
}
