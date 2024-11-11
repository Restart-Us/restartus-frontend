'use client'
import { useSendEmail } from '@/mutations/smtp'
import {
  Section,
  SectionContentArea,
  SectionImage,
  SectionImageArea
} from '@/shared/components/section'
import { Button } from '@/shared/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/shared/components/ui/card'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage
} from '@/shared/components/ui/form'
import { Input } from '@/shared/components/ui/input'
import { Textarea } from '@/shared/components/ui/textarea'
import { cn } from '@/shared/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

type ContactForm = {
  country: string
  email: string
  message: string
}

export function Main() {
  const t = useTranslations('Main')

  const { mutateAsync: sendEmail, isPending } = useSendEmail()

  const contactFormSchema = z.object({
    country: z.string().min(1, { message: t('countryMinError') }),
    email: z.string().email({ message: t('emailError') }),
    message: z
      .string()
      .min(1, { message: t('messageMinError') })
      .max(400, { message: t('messageMaxError') })
  })

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      country: '',
      email: '',
      message: ''
    }
  })

  return (
    <Section className="mt-12 md:px-10 mx-0 max-w-none lg:px-16">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(data =>
            sendEmail({
              sender: {
                email: data.email
              },
              to: [
                {
                  email: 'teste@gmail.com'
                }
              ],
              subject: 'Assunto do Email',
              htmlContent: `
              <html>
                <body>
                  <p>País: ${data.country}</p>
                  <p>Mensagem: ${data.message}</p>
                </body>
              </html>
            `
            })
          )}
          className="space-y-8 w-full"
        >
          <SectionContentArea className="md:flex-row md:gap-10 md:max-w-none">
            <div className="flex flex-col gap-4 md:w-6/12">
              <h1 className="text-[32px] lg:text-5xl font-semibold">{t('title')}</h1>
              <p className="lg:text-xl">{t('description1')}</p>
              <p className="lg:text-xl">{t('description2')}</p>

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

              <SectionImageArea className="md:max-w-none lg:mt-4">
                <SectionImage
                  src="/images/contact.jpg"
                  alt=""
                  height={400}
                  width={400}
                  className="rounded-2xl"
                />
              </SectionImageArea>
            </div>

            <Card className="border-4 rounded-xl border-[#FFCA2C] md:w-6/12 h-fit bg-[#202124] text-white">
              <CardHeader className="lg:flex-row lg:justify-between">
                <CardTitle className="text-md leading-[19.2px] lg:text-2xl">
                  {t('cardTitle')}
                </CardTitle>
                <CardDescription className="min-w-fit">{t('cardDescription')}</CardDescription>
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
                        <Textarea
                          placeholder={t('message')}
                          maxLength={400}
                          className="text-black"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription
                        className={cn('text-xs', field.value.length >= 400 && 'text-red-600')}
                      >
                        {t('maxCharacters', {
                          maxLength: 400,
                          length: field.value.length
                        })}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <p className="text-sm lg:text-[16px]">
                  By submitting the form, I agree to the{' '}
                  <a href="#" className="text-white font-bold underline">
                    Privacy Policy
                  </a>
                </p>

                <Button
                  disabled={isPending}
                  className="self-end w-fit rounded-full font-semibold text-[16px] bg-[#FFCA2C] text-black hover:bg-[#FFCA2C]"
                  size="lg"
                >
                  {t('submit')}
                </Button>
              </CardContent>
            </Card>
          </SectionContentArea>
        </form>
      </Form>
    </Section>
  )
}
