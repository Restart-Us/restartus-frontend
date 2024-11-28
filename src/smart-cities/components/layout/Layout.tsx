'use client'
import { LayoutContext } from '@/smart-cities/contexts/LayoutContext'
import { Globe, X } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next-intl/link'
import Image from 'next/image'
import { PropsWithChildren, useContext, useMemo, useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/shared/components/ui/accordion'
import { Button } from '@/shared/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/shared/components/ui/sheet'
import { cn } from '@/shared/lib/utils'

export function Layout({ children }: PropsWithChildren) {
  const { mobileMenu, toggleMobileMenu } = useContext(LayoutContext)
  const [locale, t] = [useLocale(), useTranslations('Header')]
  const [isContactOpen, setIsContactOpen] = useState(false)

  const scrollToElementById = (id: string) => {
    const solutionElement = window.document.getElementById(id)
    solutionElement?.scrollIntoView({ behavior: 'instant' })
  }

  const language = useMemo(() => {
    if (locale === 'pt') return 'PT'

    if (locale === 'es') return 'ES'

    if (locale === 'zh') return '官话'

    return 'EN'
  }, [locale])

  const languages = [
    {
      value: 'en',
      label: 'English'
    },
    {
      value: 'pt',
      label: 'Português'
    },
    {
      value: 'es',
      label: 'Español'
    },
    {
      value: 'zh',
      label: '官话'
    }
  ]

  return (
    <div className={`${mobileMenu ? 'overflow-hidden' : 'overflow-auto'} h-screen`}>
      <div
        className={`${
          mobileMenu ? 'flex flex-col' : 'hidden'
        } min-[1150px]:hidden h-full w-screen bg-[white] `}
      >
        <div className="flex items-center justify-between bg-[black] px-4 py-4">
          <Image
            src="/assets/logo.svg"
            alt="RestartUs"
            className="w-[28vw] h-[38px] md:max-[218px] md:max-w-[230px] pb-2"
            width={218}
            height={38}
          />

          <button className="hover:underline underline-offset-4" onClick={toggleMobileMenu}>
            <X color="#fff" />
          </button>
        </div>

        <div className="flex flex-col p-2">
          <button
            className="text-[black] text-left font-bold px-4 py-4 text-3xl"
            onClick={() => {
              toggleMobileMenu()
              scrollToElementById('product')
            }}
          >
            {t('product')}
          </button>

          <button
            className="text-[black] text-left font-bold px-4 py-4 text-3xl"
            onClick={() => {
              toggleMobileMenu()
              scrollToElementById('differentiates')
            }}
          >
            {t('differentiates')}
          </button>

          <button
            className="text-[black] text-left font-bold px-4 py-4 text-3xl"
            onClick={() => {
              toggleMobileMenu()
              scrollToElementById('ourProducts')
            }}
          >
            {t('ourProducts')}
          </button>

          <button
            className="text-[black] text-left font-bold px-4 py-4 text-3xl"
            onClick={() => {
              toggleMobileMenu()
              scrollToElementById('techSolution')
            }}
          >
            {t('techSolution')}
          </button>

          <Accordion type="single" collapsible>
            <AccordionItem value="beneficiaries">
              <AccordionTrigger className="text-[black] text-left font-bold px-4 py-4 text-3xl">
                {t('beneficiaries')}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col">
                <button
                  className="text-[black] text-left font-bold px-4 py-4 text-3xl"
                  onClick={() => {
                    toggleMobileMenu()
                    scrollToElementById('workers')
                  }}
                >
                  {t('workers')}
                </button>

                <button
                  className="text-[black] text-left font-bold px-4 py-4 text-3xl"
                  onClick={() => {
                    toggleMobileMenu()
                    scrollToElementById('companies')
                  }}
                >
                  {t('companies')}
                </button>

                <button
                  className="text-[black] text-left font-bold px-4 py-4 text-3xl"
                  onClick={() => {
                    toggleMobileMenu()
                    scrollToElementById('municipalities')
                  }}
                >
                  {t('municipalities')}
                </button>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="contact">
              <AccordionTrigger className="text-[black] text-left font-bold px-4 py-4 text-3xl">
                {t('contact')}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col px-8 py-1">
                <div className="flex items-center gap-2">
                  <p className="text-[black] font-semibold">Email:</p>

                  <p className="text-[black]">info@restartus.org</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-[black] font-semibold">{t('phone')}:</p>

                  <p className="text-[black]">+351 913 867 906</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="mt-4 flex justify-between items-center px-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="items-center gap-2 flex hover:bg-[#66666680] rounded-full"
              >
                <Globe size={20} color="#000" />

                <p className="text-[black] text-sm">{language}</p>
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="h-full md:p-20 lg:p-40">
              <SheetHeader>
                <SheetTitle className="text-3xl lg:text-4xl font-bold">
                  {t('preferenceLanguage')}
                </SheetTitle>
              </SheetHeader>
              <div className="mt-16 grid sm:grid-cols-2 xl:grid-cols-4 gap-8">
                {languages.map(language => (
                  <Link key={language.value} href="/smartcities" locale={language.value}>
                    <Button
                      variant={language.value === locale ? 'default' : 'ghost'}
                      className={cn(
                        'h-[56px] w-full lg:w-[254px] text-lg justify-start text-[#000]',
                        language.value === locale
                          ? 'bg-[#18181b] text-[#fff] hover:bg-[#18181b] hover:opacity-90'
                          : 'hover:bg-[#F4F4F5]'
                      )}
                    >
                      {language.label}
                    </Button>
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>

          {/* {locale === 'en' ? (
            <Link href="/smartcities" locale="pt" className="flex items-center gap-2 p-4">
              <Globe size={20} color="#000" />

              <p className="text-[black] text-sm">PT</p>
            </Link>
          ) : (
            <Link href="/smartcities" locale="en" className="flex items-center gap-2 p-4">
              <Globe size={20} color="#000" />

              <p className="text-[black] text-sm">EN</p>
            </Link>
          )} */}
        </div>
      </div>

      <div className={`${mobileMenu ? 'opacity-0' : 'opacity-100'}`}>{children}</div>
    </div>
  )
}
