'use client'
import { useMemo } from 'react'
import { Button, ButtonProps } from '../ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet'
import { Globe } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next-intl/link'
import { cn } from '@/shared/lib/utils'
import { plus_jakarta_sans } from '@/app/fonts'

type LanguageSheetProps = {
  to: string
  buttonProps?: ButtonProps
}

export function LanguageSheet({ buttonProps, to }: LanguageSheetProps) {
  const [locale, t] = [useLocale(), useTranslations('Header')]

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
    <Sheet>
      <SheetTrigger asChild>
        <Button
          {...buttonProps}
          variant="ghost"
          className={cn(
            'items-center gap-2 flex hover:bg-[#66666680] rounded-full',
            buttonProps?.className,
            plus_jakarta_sans.className
          )}
        >
          <Globe size={20} color="#fff" />

          <p className={`text-[white] text-sm ${plus_jakarta_sans.className}`}>{language}</p>
        </Button>
      </SheetTrigger>
      <SheetContent side="top" className={`h-full md:p-20 lg:p-40 ${plus_jakarta_sans.className}`}>
        <SheetHeader>
          <SheetTitle className="text-3xl lg:text-4xl font-bold">
            {t('preferenceLanguage')}
          </SheetTitle>
        </SheetHeader>
        <div className="mt-16 grid sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {languages.map(language => (
            <Link key={language.value} href={to} locale={language.value}>
              <Button
                variant={language.value === locale ? 'default' : 'ghost'}
                className={cn(
                  'h-[56px] w-full lg:w-[254px] text-lg justify-start',
                  language.value === locale
                    ? 'bg-[#18181B] text-[white] hover:opacity-90 hover:bg-[#18181B]'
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
  )
}
