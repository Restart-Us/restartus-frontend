'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { GenericTable } from '@/shared/components/ui/GenericTable'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface SolutionTechnicalAdvantagesProps {
    technicalAdvantages: {
        title: string
        headers?: string[]
        rows?: string[][]
        closing?: string
    }
}

/**
 * SolutionTechnicalAdvantages component renders the technical advantages section
 * with a table and optional closing text.
 */
export function SolutionTechnicalAdvantages({ technicalAdvantages }: SolutionTechnicalAdvantagesProps) {
    return (
        <div className="w-full bg-white py-8 border-t border-neutral-200 text-black">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                <ScrollAnimation>
                    <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-semibold text-neutral-900 mb-12 text-center">
                        {technicalAdvantages.title}
                    </h2>
                </ScrollAnimation>

                <ScrollAnimation delay={200}>
                    {'headers' in technicalAdvantages && technicalAdvantages.headers && technicalAdvantages.rows && (
                        <GenericTable headers={technicalAdvantages.headers} rows={technicalAdvantages.rows} />
                    )}
                </ScrollAnimation>

                {'closing' in technicalAdvantages && technicalAdvantages.closing && (
                    <ScrollAnimation delay={300}>
                        <MarkdownText
                            text={technicalAdvantages.closing}
                            className="text-lg md:text-xl font-medium text-neutral-900 mt-16 text-center max-w-4xl mx-auto"
                        />
                    </ScrollAnimation>
                )}
            </div>
        </div>
    )
}
