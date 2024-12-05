'use client'
import { plus_jakarta_sans } from '@/app/fonts'
import { LayoutContext } from '@/about/contexts'
import { cn } from '@/shared/lib/utils'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { HtmlHTMLAttributes, useContext } from 'react'
import { LanguageSheet } from '../../../shared/components/language'
import { Button } from '../../../shared/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '../../../shared/components/ui/popover'

export function Header({ className, ...props }: HtmlHTMLAttributes<HTMLElement>) {
  const [locale, t] = [useLocale(), useTranslations('Header')]

  const { toggleMobileMenu } = useContext(LayoutContext)

  const scrollToElementById = (id: string) => {
    const solutionElement = window.document.getElementById(id)
    solutionElement?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      {...props}
      className={cn(
        'w-full py-4 px-4 md:px-8 flex items-center justify-center',
        className,
        plus_jakarta_sans.className
      )}
    >
      <nav className="w-full flex items-center justify-between xl:mx-12">
        <div className="flex items-center gap-4">
          <Image
            src="/assets/logo.svg"
            alt="RestartUs"
            className="w-[28vw] h-[38px] md:max-[218px] md:max-w-[230px] pb-2 md:ml-[-20px]"
            width={218}
            height={38}
          />

          <Button
            variant="link"
            className={`text-[white] hover:underline hidden min-[1150px]:flex ${plus_jakarta_sans.className}`}
            onClick={() => {
              scrollToElementById('restartus')
            }}
          >
            {t('restartus')}
          </Button>

          <Button
            variant="link"
            className={`text-[white] hover:underline hidden min-[1150px]:flex ${plus_jakarta_sans.className}`}
            onClick={() => {
              scrollToElementById('differentiates')
            }}
          >
            {t('differentiates')}
          </Button>

          {/* <Button
            variant="link"
            className="text-[white] hover:underline hidden min-[1150px]:flex"
            onClick={() => {
              scrollToElementById('ourProducts')
            }}
          >
            {t('ourProducts')}
          </Button> */}

          <Button
            variant="link"
            className={`text-[white] hover:underline hidden min-[1150px]:flex ${plus_jakarta_sans.className}`}
            onClick={() => {
              scrollToElementById('techSolution')
            }}
          >
            {t('techSolution')}
          </Button>

          <Button
            variant="link"
            className={`text-[white] hover:underline hidden min-[1150px]:flex ${plus_jakarta_sans.className}`}
            onClick={() => {
              scrollToElementById('academy')
            }}
          >
            {t('academy')}
          </Button>

          <Button
            variant="link"
            className={`text-[white] hover:underline hidden min-[1150px]:flex ${plus_jakarta_sans.className}`}
            onClick={() => {
              scrollToElementById('smartCities')
            }}
          >
            {t('smartCities')}
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <LanguageSheet
            to="/about"
            buttonProps={{
              className: `hidden min-[1150px]:flex text-[white] text-sm ${plus_jakarta_sans.className}`
            }}
          />

          <Popover>
            <PopoverTrigger asChild>
              <Button
                className={`hidden text-[white] bg-[#1E1E20] hover:bg-[##1E1E20] hover:opacity-95 min-[1150px]:block ${plus_jakarta_sans.className}`}
              >
                {t('contact')}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-fit">
              <div className="flex items-center gap-2">
                <p className={`font-semibold ${plus_jakarta_sans.className}`}>Email:</p>

                <p className={plus_jakarta_sans.className}>info@restartus.org</p>
              </div>
              <div className="flex items-center gap-2">
                <p className={`font-semibold ${plus_jakarta_sans.className}`}>{t('phone')}:</p>

                <p className={plus_jakarta_sans.className}>+351 913 867 906</p>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <button
          className={`min-[1150px]:hidden text-sm text-[white] ${plus_jakarta_sans.className}`}
          onClick={toggleMobileMenu}
        >
          {t('menu')}
        </button>
      </nav>
    </header>
  )
}
