'use client'
import { cn } from '@/smart-cities/lib/utils'
import { Globe } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next-intl/link'
import { HtmlHTMLAttributes, PropsWithChildren, useContext } from 'react'
import { Button } from '../ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '../ui/dropdown-menu'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import Image from 'next/image'
import { LayoutContext } from '@/smart-cities/contexts'
import { plus_jakarta_sans } from '@/app/fonts'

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
      className={cn('w-full py-4 px-4 md:px-8 flex items-center justify-center', className)}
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
            <PopoverContent className="p-0 flex flex-col bg-transparent">
              <Button
                onClick={e => {
                  scrollToElementById('workers')
                }}
              >
                {t('workers')}
              </Button>
              <Button
                onClick={e => {
                  scrollToElementById('companies')
                }}
              >
                {t('companies')}
              </Button>
              <Button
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
          {locale === 'en' ? (
            <Link
              href="/smartcities"
              locale="pt"
              className="items-center gap-2 hidden min-[1150px]:flex"
            >
              <Globe size={20} color="#fff" />

              <p className="text-[white] text-sm">PT</p>
            </Link>
          ) : (
            <Link
              href="/smartcities"
              locale="en"
              className="items-center gap-2 hidden min-[1150px]:flex"
            >
              <Globe size={20} color="#fff" />

              <p className="text-[white] text-sm">EN</p>
            </Link>
          )}

          <Popover>
            <PopoverTrigger asChild>
              <Button className="hidden min-[1150px]:block">{t('contact')}</Button>
            </PopoverTrigger>
            <PopoverContent className="w-fit">
              <div className="flex items-center gap-2">
                <p className="font-semibold">Email:</p>

                <p className="">info@restartus.org</p>
              </div>
              <div className="flex items-center gap-2">
                <p className=" font-semibold">{t('phone')}:</p>

                <p className="">+351 913 867 906</p>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <button className="min-[1150px]:hidden text-sm text-[white]" onClick={toggleMobileMenu}>
          Menu
        </button>
      </nav>
    </header>
  )
}
