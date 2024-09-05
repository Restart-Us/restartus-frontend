import { cn } from '@/smart-cities/lib/utils'
import { HtmlHTMLAttributes } from 'react'

type SectionTopicProps = HtmlHTMLAttributes<HTMLHeadingElement>

export function SectionTopic({ className, ...props }: SectionTopicProps) {
  return (
    <h2
      {...props}
      className={cn('text-xs tracking-[2px] text-[#F8A63D] md:text-sm md:font-medium', className)}
    />
  )
}
