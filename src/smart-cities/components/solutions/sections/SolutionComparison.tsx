'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { GenericTable } from '@/shared/components/ui/GenericTable'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface SolutionComparisonProps {
    comparison: {
        title: string
        image?: string
        description?: string
        headers: string[]
        rows: string[][]
        closing?: string
    }
}

/**
 * SolutionComparison component renders a comparison table section
 * with optional header image and closing text.
 */
export function SolutionComparison({ comparison }: SolutionComparisonProps) {
    return (
        <div className="w-full bg-neutral-50 py-8 text-black border-b border-neutral-200">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                <SectionHeader
                    title={comparison.title}
                    image={comparison.image}
                    description={comparison.description}
                    layout="side-by-side"
                />

                <ScrollAnimation delay={200}>
                    <GenericTable headers={comparison.headers} rows={comparison.rows} />
                </ScrollAnimation>

                {comparison.closing && (
                    <ScrollAnimation delay={300}>
                        <MarkdownText text={comparison.closing} className="text-lg font-bold text-neutral-900 mt-8" />
                    </ScrollAnimation>
                )}
            </div>
        </div>
    )
}
