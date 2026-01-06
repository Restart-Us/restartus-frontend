import { cn } from '@/shared/lib/utils'
import { HtmlHTMLAttributes } from 'react'

type SectionImageAreaProps = HtmlHTMLAttributes<HTMLDivElement>

export function SectionImageArea({ className, ...props }: SectionImageAreaProps) {
  return <div {...props} className={cn('flex w-full md:max-w-[560px]', className)} />
}
