'use client'
import { cn } from '@/shared/lib/utils'
import { useLocale } from 'next-intl'
import Link from 'next-intl/link'
import { plus_jakarta_sans } from '@/app/fonts'
import { ButtonProps } from '../ui/button'

type LanguageSheetProps = {
  to: string
  buttonProps?: ButtonProps
}

export function LanguageSheet({ to }: LanguageSheetProps) {
  const locale = useLocale()

  const languages = [
    { value: 'en', label: 'EN' },
    { value: 'es', label: 'ES' },
    { value: 'zh', label: '简' },
    { value: 'pt', label: 'PT' },

  ]

  return (
    <div className={cn('flex items-center gap-2 text-white', plus_jakarta_sans.className)}>
      {languages.map((lang, index) => (
        <div key={lang.value} className="flex items-center">
          <Link
            href={to}
            locale={lang.value}
            className={cn(
              'text-sm transition-opacity hover:opacity-80 px-1',
              locale === lang.value ? 'font-bold opacity-100' : 'font-medium opacity-60'
            )}
          >
            {lang.label}
          </Link>
          {index < languages.length - 1 && (
            <span className="text-white/40 text-sm select-none">/</span>
          )}
        </div>
      ))}
    </div>
  )
}
