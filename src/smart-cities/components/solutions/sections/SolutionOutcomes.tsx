'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { GenericTable } from '@/shared/components/ui/GenericTable'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface SolutionOutcomesProps {
    policyOutcomes: {
        title: string
        image?: string
        headers?: string[]
        rows?: string[][]
        content?: string
        closing?: string
    }
}

/**
 * SolutionOutcomes component renders the policy outcomes section.
 * Supports both table format and text content format.
 */
export function SolutionOutcomes({ policyOutcomes }: SolutionOutcomesProps) {
    return (
        <div className="w-full bg-neutral-50 py-8 border-t border-neutral-200 text-black">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                <ScrollAnimation>
                    <SectionHeader
                        title={policyOutcomes.title}
                        image={'image' in policyOutcomes ? policyOutcomes.image : undefined}
                    />
                </ScrollAnimation>

                {/* Generic Table Section (for most solutions) */}
                {'headers' in policyOutcomes && policyOutcomes.headers && policyOutcomes.rows && (
                    <ScrollAnimation delay={200}>
                        <GenericTable headers={policyOutcomes.headers} rows={policyOutcomes.rows} />
                    </ScrollAnimation>
                )}

                {/* Text Content (for JobMod) */}
                {'content' in policyOutcomes && policyOutcomes.content && (
                    <ScrollAnimation delay={200}>
                        <MarkdownText
                            text={policyOutcomes.content}
                            className="text-xl text-neutral-800 leading-relaxed font-medium text-center max-w-4xl mx-auto"
                        />
                    </ScrollAnimation>
                )}

                {policyOutcomes.closing && (
                    <ScrollAnimation delay={300}>
                        <MarkdownText
                            text={policyOutcomes.closing}
                            className="text-lg font-bold text-neutral-900 mt-12 text-center"
                        />
                    </ScrollAnimation>
                )}
            </div>
        </div>
    )
}
