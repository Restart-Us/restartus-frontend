import { notFound } from 'next/navigation'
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

    const content = getSolutionContent(slug, locale)

    if (!content) {
        notFound()
    }

    return <SolutionPageLayout content={content} />
}
