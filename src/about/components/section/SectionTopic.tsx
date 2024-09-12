import { cn } from '@/smart-cities/lib/utils'
import { HtmlHTMLAttributes } from 'react'

type SectionTopicProps = HtmlHTMLAttributes<HTMLHeadingElement>

export function SectionTopic({ className, ...props }: SectionTopicProps) {
  return (
    <h2
      {...props}
      className={cn(
        'text-xs tracking-[2px] text-[#DF9537] md:text-base md:font-semibold',
        className
      )}
    />
  )
}
