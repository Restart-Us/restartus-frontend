import { cn } from '@/shared/lib/utils'
import { plus_jakarta_sans } from '@/app/fonts'
import { HtmlHTMLAttributes, RefObject } from 'react'

type SectionProps = HtmlHTMLAttributes<HTMLElement> & {
  innerRef?: RefObject<HTMLElement>
}

export function Section({ className, innerRef, ...props }: SectionProps) {
  return (
    <section
      {...props}
      ref={innerRef}
      className={cn(
        'w-full flex flex-col gap-10 justify-between basis-auto grow shrink max-w-[1160px] mx-auto px-5 py-[50px] overflow-hidden md:flex-row md:py-20',
        className,
        plus_jakarta_sans.className
      )}
    />
  )
}
