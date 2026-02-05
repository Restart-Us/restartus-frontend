'use client'

import React from 'react'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface TechnicalCapabilityGroup {
    title: string
    items: string[]
}

interface SolutionTechnicalCapabilitiesProps {
    technicalCapabilities: {
        title: string
        image?: string
        groups: TechnicalCapabilityGroup[]
    }
}

/**
 * SolutionTechnicalCapabilities component renders the technical capabilities section
 * (DaaS-specific) with grouped capability lists on a dark background.
 */
export function SolutionTechnicalCapabilities({ technicalCapabilities }: SolutionTechnicalCapabilitiesProps) {
    return (
        <div className="w-full bg-neutral-900 technical-capabilities py-8 text-white">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                {technicalCapabilities.image && (
                    <ScrollAnimation>
                        <div className="relative w-full h-[400px] mb-12 overflow-hidden rounded-sm">
                            <Image
                                src={technicalCapabilities.image}
                                alt={technicalCapabilities.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </ScrollAnimation>
                )}

                <ScrollAnimation delay={100}>
                    <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-semibold mb-8">
                        {technicalCapabilities.title}
                    </h2>
                </ScrollAnimation>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {technicalCapabilities.groups.map((group, idx) => (
                        <ScrollAnimation key={idx} delay={200 + (idx * 100)}>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-6 flex items-start gap-3">
                                    <Check className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                                    {group.title}
                                </h3>
                                <ul className="space-y-4">
                                    {group.items.map((item, i) => (
                                        <li key={i} className="text-sm border-l border-neutral-800 pl-4">
                                            <MarkdownText text={item} className="text-neutral-400 leading-relaxed" />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>
            </div>
        </div>
    )
}
