import { notFound } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { getCaseContent } from '@/smart-cities/data/cases-content'
import { CasePageLayout } from '@/smart-cities/components/cases'
import { loadMessages } from '@/lib/loadMessages'

interface PageProps {
    params: Promise<{ slug: string; locale: string }>
}

export default async function CasePage({ params }: PageProps) {
    const { slug, locale } = await params
    const content = getCaseContent(slug, locale)
    if (!content) notFound()

    const messages = await loadMessages(locale)

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <CasePageLayout content={content} />
        </NextIntlClientProvider>
    )
}
