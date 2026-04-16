'use client'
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
import { LayoutContext } from '@/smart-cities/contexts/LayoutContext'
import { Globe, X } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next-intl/link'
import Image from 'next/image'
import { PropsWithChildren, useContext, useMemo, useState } from 'react'

export function Layout({ children }: PropsWithChildren) {
  const { mobileMenu, toggleMobileMenu } = useContext(LayoutContext)
  const [locale, t] = [useLocale(), useTranslations('Header')]
  const [isContactOpen, setIsContactOpen] = useState(false)

  const scrollToElementById = (id: string) => {
    const el = window.document.getElementById(id)
    el?.scrollIntoView({ behavior: 'instant' })
  }

  const handleMobileNav = (id: string) => {
    toggleMobileMenu()
    const currentPath = window.location.pathname
    // Middleware rewrites /en → /en/smartcities, so browser URL stays /en, /es, /zh
    const isHomePage = /^\/(en|es|zh)\/?$/.test(currentPath)
    if (isHomePage) {
      setTimeout(() => scrollToElementById(id), 50)
    } else {
      setTimeout(() => { window.location.href = `/${locale}/smartcities#${id}` }, 50)
    }
  }

  const language = useMemo(() => {
    if (locale === 'pt') return 'PT'
    if (locale === 'es') return 'ES'
    if (locale === 'zh') return '简'
    return 'EN'
  }, [locale])

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'zh', label: '官话' },
    { value: 'es', label: 'Español' },
    { value: 'pt', label: 'Português' },
  ]

  return (
    <div className={`${mobileMenu ? 'overflow-hidden' : 'overflow-auto'} h-screen`}>
      <div
        className={`${mobileMenu ? 'flex flex-col' : 'hidden'
          } min-[1150px]:hidden h-full w-screen bg-[white] `}
      >
        <div className="flex items-center justify-between bg-[black] px-4 py-4">
          <Image
            src="/assets/logo.svg"
            alt="RestartUs"
            className="w-[28vw] h-[38px] md:max-[218px] md:max-w-[230px] pb-2 rounded-none"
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
            onClick={() => handleMobileNav('solutions')}
          >
            {t('navSolutions')}
          </button>

          <button
            className="text-[black] text-left font-bold px-4 py-4 text-3xl"
            onClick={() => handleMobileNav('jobmod')}
          >
            {t('navJobMod')}
          </button>

          <button
            className="text-[black] text-left font-bold px-4 py-4 text-3xl"
            onClick={() => handleMobileNav('cases')}
          >
            {t('navCases')}
          </button>

          <Link href="/vision" onClick={toggleMobileMenu}>
            <button className="text-[black] text-left font-bold px-4 py-4 text-3xl">
              {t('navVision')}
            </button>
          </Link>

          <button
            className="text-[black] text-left font-bold px-4 py-4 text-3xl"
            onClick={() => handleMobileNav('contact')}
          >
            {t('contact')}
          </button>
        </div>

        <div className="mt-4 flex justify-between items-center px-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="items-center gap-2 flex hover:bg-[#66666680] rounded-none"
              >
                <Globe size={20} color="#000" />
                <p className="text-[black] text-sm">{language}</p>
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="h-full md:p-20 lg:p-40 rounded-none">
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
                        'h-[56px] w-full lg:w-[254px] text-lg justify-start text-[#000] rounded-none',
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
        </div>
      </div>

      <div className={`${mobileMenu ? 'opacity-0' : 'opacity-100'}`}>{children}</div>
    </div>
  )
}
