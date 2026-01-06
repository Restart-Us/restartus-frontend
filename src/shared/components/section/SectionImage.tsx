import { cn } from '@/shared/lib/utils'
import Image, { ImageProps } from 'next/image'

type SectionImageProps = ImageProps

export function SectionImage({ className, ...props }: SectionImageProps) {
  return (
    <Image
      {...props}
      alt={props.alt || ''}
      className={cn('rounded-md object-contain m-auto w-full', className)}
    />
  )
}
