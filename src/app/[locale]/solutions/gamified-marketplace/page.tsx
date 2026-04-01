import { NextIntlClientProvider } from 'next-intl'
import { loadMessages } from '@/lib/loadMessages'
import { GamifiedMarketplacePage } from '@/smart-cities/components/gamified-marketplace/GamifiedMarketplacePage'

interface PageProps {
    params: Promise<{ locale: string }>
}

export default async function GamifiedMarketplace({ params }: PageProps) {
    const { locale } = await params
    const messages = await loadMessages(locale)

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <GamifiedMarketplacePage />
        </NextIntlClientProvider>
    )
}
