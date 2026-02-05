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
        'w-full px-4 md:px-8 py-[50px] md:py-20 max-w-screen-2xl mx-auto overflow-hidden',
        className,
        plus_jakarta_sans.className
      )}
    >
      <div className="flex flex-col gap-10 justify-between basis-auto grow shrink xl:mx-20 md:flex-row">
        {props.children}
      </div>
    </section>
  )
}
