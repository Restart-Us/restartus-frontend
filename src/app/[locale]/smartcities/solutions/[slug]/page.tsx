import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { createTranslator, NextIntlClientProvider } from 'next-intl'
import { getSolutionContent } from '@/smart-cities/data/solutions-content'
import { SolutionPageLayout } from '@/smart-cities/components/solutions/SolutionPageLayout'
import { loadMessages } from '@/lib/loadMessages'
import { generateHreflangAlternates } from '@/lib/hreflang'

interface PageProps {
    params: Promise<{
        slug: string
        locale: string
    }>
}

async function loadSolution({ slug, locale }: Awaited<PageProps['params']>) {
    const messages = await loadMessages(locale)
    const t = createTranslator({ locale, messages, namespace: 'Solutions' })
    const content = getSolutionContent(slug, t)

    if (!content) {
        notFound()
    }

    return { messages, content }
}

export async function generateMetadata(
    { params }: PageProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const { locale, slug } = await params
    const { content } = await loadSolution({ locale, slug })
    const { title, subtitle: description } = content.hero
    const { canonical: defaultCanonical, languages } = generateHreflangAlternates(
        `/smartcities/solutions/${content.slug}`
    )
    const canonical = languages[locale] ?? defaultCanonical
    const images = (await parent).openGraph?.images ?? undefined

    return {
        title,
        description,
        alternates: { canonical, languages },
        openGraph: {
            type: 'website',
            title,
            description,
            url: canonical,
            images
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description
        }
    }
}

export default async function SolutionPage({ params }: PageProps) {
    const { slug, locale } = await params
    const { messages, content } = await loadSolution({ slug, locale })

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <SolutionPageLayout content={content} />
        </NextIntlClientProvider>
    )
}
