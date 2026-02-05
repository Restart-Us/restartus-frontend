'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface FeatureItem {
    id?: number
    title: string
    description: string
    icon?: React.ReactNode
}

interface SolutionMainFeaturesProps {
    mainFeatures: {
        title: string
        image?: string
        description?: string
        items: FeatureItem[]
        closing?: string
    }
}

/**
 * SolutionMainFeatures component renders the main features/core engines section
 * with a grid of feature cards.
 */
export function SolutionMainFeatures({ mainFeatures }: SolutionMainFeaturesProps) {
    return (
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 main-features text-black">
            <SectionHeader
                title={mainFeatures.title}
                image={mainFeatures.image}
                description={mainFeatures.description}
                layout="side-by-side"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                {mainFeatures.items.map((item, idx) => (
                    <ScrollAnimation key={idx} delay={idx * 100}>
                        <div className="group p-8 border border-neutral-200 hover:border-red-600 transition-colors duration-300 bg-white h-full">
                            {item.icon && (
                                <div className="text-3xl text-red-600 mb-6 group-hover:scale-110 transition-transform duration-300 origin-left">
                                    {item.icon}
                                </div>
                            )}
                            <h3 className="text-xl font-bold text-neutral-900 mb-4 group-hover:text-red-600 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-neutral-600 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>

            {mainFeatures.closing && (
                <ScrollAnimation delay={200}>
                    <MarkdownText text={mainFeatures.closing} className="text-lg font-medium text-neutral-900 mt-12" />
                </ScrollAnimation>
            )}
        </div>
    )
}
