import { NextIntlClientProvider } from 'next-intl'
import { loadMessages } from '@/lib/loadMessages'
import { VisionPage } from '@/smart-cities/components/vision/VisionPage'

interface PageProps {
    params: Promise<{ locale: string }>
}

export default async function OurVision({ params }: PageProps) {
    const { locale } = await params
    const messages = await loadMessages(locale)

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <VisionPage />
        </NextIntlClientProvider>
    )
}
