'use client'
import { plus_jakarta_sans } from '@/app/fonts'
import { LayoutContext } from '@/smart-cities/contexts'
import { cn } from '@/shared/lib/utils'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname } from 'next-intl/client' // Import usePathname
import Image from 'next/image'
import { HtmlHTMLAttributes, useContext } from 'react'
import { LanguageSheet } from '@/shared/components/language'
import { Button } from '@/shared/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover'
import Link from 'next/link'

export function Header({ className, ...props }: HtmlHTMLAttributes<HTMLElement>) {
  const [locale, t] = [useLocale(), useTranslations('Header')]
  const pathname = usePathname() // Get current pathname

  const { toggleMobileMenu } = useContext(LayoutContext)

  const scrollToElementById = (id: string) => {
    const solutionElement = window.document.getElementById(id)
    solutionElement?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      {...props}
      className={cn('w-full py-4 px-4 md:px-8 flex items-center justify-center', className)}
    >
      <nav className="w-full flex items-center justify-between xl:mx-12">
        <div className="flex items-center gap-4">
          <Image
            src="/assets/logo.svg"
            alt="RestartUs"
            className="w-[28vw] h-[38px] md:max-[218px] md:max-w-[230px] pb-2 md:ml-[-20px] rounded-none"
            width={218}
            height={38}
          />

          <Button
            variant="link"
            className={`text-[white] hover:underline hidden min-[1150px]:flex ${plus_jakarta_sans.className}`}
            onClick={() => {
              scrollToElementById('product')
            }}
          >
            {t('product')}
          </Button>

          <Button
            variant="link"
            className="text-[white] hover:underline hidden min-[1150px]:flex"
            onClick={() => {
              scrollToElementById('differentiates')
            }}
          >
            {t('differentiates')}
          </Button>

          <Button
            variant="link"
            className="text-[white] hover:underline hidden min-[1150px]:flex"
            onClick={() => {
              scrollToElementById('ourProducts')
            }}
          >
            {t('ourProducts')}
          </Button>

          <Button
            variant="link"
            className="text-[white] hover:underline hidden min-[1150px]:flex"
            onClick={() => {
              scrollToElementById('techSolution')
            }}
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
                onClick={e => {
                  scrollToElementById('workers')
                }}
              >
                {t('workers')}
              </Button>
              <Button
                className="bg-[#18181B] text-[#fff] hover:opacity-75 border-none hover:bg-[#18181b] rounded-none"
                onClick={e => {
                  scrollToElementById('companies')
                }}
              >
                {t('companies')}
              </Button>
              <Button
                className="bg-[#18181B] text-[#fff] hover:opacity-75 border-none hover:bg-[#18181b] rounded-none"
                onClick={e => {
                  scrollToElementById('municipalities')
                }}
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
