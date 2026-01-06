import { cn } from '@/shared/lib/utils'
import { HtmlHTMLAttributes } from 'react'

type SectionContentAreaProps = HtmlHTMLAttributes<HTMLDivElement>

export function SectionContentArea({ className, ...props }: SectionContentAreaProps) {
  return <div {...props} className={cn('flex flex-col gap-4 md:max-w-[560px] w-full', className)} />
}
