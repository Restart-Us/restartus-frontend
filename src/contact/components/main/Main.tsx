'use client'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/shared/components/ui/form'
import { useTranslations } from 'next-intl'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Image from 'next/image'
import {
  Section,
  SectionContentArea,
  SectionImage,
  SectionImageArea
} from '@/shared/components/section'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/shared/components/ui/card'
import { Textarea } from '@/shared/components/ui/textarea'
import { cn } from '@/shared/lib/utils'

const contactFormSchema = z.object({
  country: z.string().min(1),
  email: z.string().email(),
  message: z.string().max(400)
})

type ContactForm = z.infer<typeof contactFormSchema>

export function Main() {
  const t = useTranslations('Main')

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      country: '',
      email: '',
      message: ''
    }
  })

  const onSubmit = () => {}

  return (
    <Section className="mt-12">
      <SectionContentArea>
        <h1 className="text-[32px] text- font-semibold">{t('title')}</h1>
        <p>{t('description1')}</p>
        <p>{t('description2')}</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input placeholder={t('country')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <SectionImageArea>
              <SectionImage
                src="/images/contact.jpg"
                alt=""
                height={200}
                width={200}
                className="rounded-2xl"
              />
            </SectionImageArea>

            <Card className="border-4 rounded-xl border-[#00ff8e]">
              <CardHeader>
                <CardTitle className="text-md leading-[19.2px]">{t('cardTitle')}</CardTitle>
                <CardDescription>{t('cardDescription')}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Email *" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea placeholder={t('message')} maxLength={400} {...field} />
                      </FormControl>
                      <FormDescription className={cn(field.value.length >= 400 && 'text-red-600')}>
                        {t('maxCharacters', {
                          maxLength: 400,
                          length: field.value.length
                        })}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </form>
        </Form>
      </SectionContentArea>
    </Section>
  )
}
