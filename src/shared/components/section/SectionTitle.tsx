import { plus_jakarta_sans } from '@/app/fonts'
import { cn } from '@/shared/lib/utils'
import { HtmlHTMLAttributes } from 'react'

type SectionTitleProps = HtmlHTMLAttributes<HTMLHeadingElement>

export function SectionTitle({ className, ...props }: SectionTitleProps) {
  return (
    <h3
      {...props}
      className={cn(
        'text-4xl leading-[1.2em] font-bold md:leading-[38px] md:max-w-[432px]',
        className,
        plus_jakarta_sans.className
      )}
    />
  )
}
