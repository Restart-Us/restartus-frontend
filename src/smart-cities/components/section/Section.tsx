import { cn } from '@/smart-cities/lib/utils'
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
        'w-full flex flex-col gap-10 justify-between basis-auto grow shrink max-w-[1140px] mx-auto px-5 py-[50px] overflow-hidden md:flex-row md:py-20',
        className
      )}
    />
  )
}
