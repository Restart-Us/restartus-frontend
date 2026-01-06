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
import { useToast } from '@/shared/hooks/use-toast'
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

  const { toast } = useToast()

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

  const { mutateAsync: sendEmail, isPending } = useSendEmail({
    onSuccess() {
      toast({
        title: t('toast-success-title'),
        description: t('toast-success-description')
      })

      form.reset()
    },
    onError() {
      toast({
        title: t('toast-error-title'),
        description: t('toast-error-description'),
        variant: 'destructive'
      })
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
                  email: 'info@restartus.org'
                }
              ],
              subject: 'User contact / RestartUs platform',
              htmlContent: `
  <html>
    <body style="font-family: Arial, sans-serif; color: #ddd; background-color: #202124; padding: 20px; margin: 0;">
      <div style="max-width: 600px; margin: auto; background-color: #333; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); overflow: hidden;">
        
        <div style="background-color: #4CAF50; padding: 20px; text-align: center;">
          <h2 style="color: #fff; font-size: 24px; margin: 0;">Novo Contato Recebido</h2>
        </div>
        
        <div style="padding: 20px;">
          <p style="font-size: 1.1em; margin: 0 0 15px; color: #ddd;"><strong>País:</strong> ${data.country}</p>
          <p style="font-size: 1.1em; margin: 0 0 15px; color: #ddd;"><strong>E-mail:</strong> ${data.email}</p>
        </div>
        
        <div style="background-color: #444; padding: 20px; border-top: 1px solid #555;">
          <p style="font-size: 1.1em; color: #ccc; white-space: pre-wrap; margin: 0;">${data.message}</p>
        </div>
        
      </div>
    </body>
  </html>
`
            })
          )}
          className="space-y-8 w-full"
        >
          <SectionContentArea className="md:flex-row md:gap-10 md:max-w-none">
            <div className="flex flex-col gap-4 md:w-6/12">
              <h1 className="text-2xl lg:text-3xl xl:text-5xl font-semibold">{t('title')}</h1>
              <p className="lg:text-xl">{t('description1')}</p>
              <p className="lg:text-xl">{t('description2')}</p>

              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input className="text-black" placeholder={t('country')} {...field} />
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
              <CardHeader className="xl:flex-row xl:justify-between">
                <CardTitle className="text-md leading-[19.2px] lg:text-xl xl:text-2xl">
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
                        <Input className="text-black" placeholder="Email *" {...field} />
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
                  {t('policy')}{' '}
                  <a
                    target="_blank"
                    href="https://restartus.org/politica-de-privacidade-2/"
                    className="text-white font-bold underline"
                  >
                    {t('policy-anchor')}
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
