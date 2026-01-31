import { notFound } from 'next/navigation'
import { createTranslator, NextIntlClientProvider } from 'next-intl'
import { getSolutionContent } from '@/smart-cities/data/solutions-content' // Adjust import path if needed
import { SolutionPageLayout } from '@/smart-cities/components/solutions/SolutionPageLayout'

interface PageProps {
    params: Promise<{
        slug: string
        locale: string
    }>
}

export default async function SolutionPage({ params }: PageProps) {
    const resolvedParams = await params
    const { slug, locale } = resolvedParams

    console.log(slug, locale)
    const messages = (await import(`../../../../../messages/${locale}.json`)).default
    const t = createTranslator({ locale, messages, namespace: 'Solutions' })
    const content = getSolutionContent(slug, t)

    if (!content) {
        notFound()
    }

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <SolutionPageLayout content={content} />
        </NextIntlClientProvider>
    )
}
