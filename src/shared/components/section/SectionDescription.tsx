import { cn } from '@/shared/lib/utils'
import { HtmlHTMLAttributes } from 'react'

type SectionDescriptionProps = HtmlHTMLAttributes<HTMLParagraphElement>

export function SectionDescription({ className, ...props }: SectionDescriptionProps) {
  return (
    <p
      {...props}
      className={cn('leading-[1.6em] md:leading-7 md:text-xl md:max-w-[432px]', className)}
    />
  )
}
