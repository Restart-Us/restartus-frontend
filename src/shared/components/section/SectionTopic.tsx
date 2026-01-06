import { cn } from '@/shared/lib/utils'
import { HtmlHTMLAttributes } from 'react'

type SectionTopicProps = HtmlHTMLAttributes<HTMLHeadingElement>

export function SectionTopic({ className, ...props }: SectionTopicProps) {
  return (
    <h2
      {...props}
      className={cn('text-sm tracking-[2px] text-[#DF9537] md:text-base font-semibold', className)}
    />
  )
}
