'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'
import { ChevronRight } from 'lucide-react'

interface JobModAICoreProps {
    title: string
    description: string
    capabilities: string[]
    closing: string
}

/**
 * JobModAICore - Section about JM1 AI assistant core capabilities
 * Shows what the AI continuously does for users
 */
export function JobModAICore({ title, description, capabilities, closing }: JobModAICoreProps) {
    return (
        <div className="w-full bg-neutral-50 py-8 text-black border-b border-neutral-200">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                <ScrollAnimation>
                    <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-bold mb-8 leading-tight">
                        {title}
                    </h2>
                </ScrollAnimation>

                <ScrollAnimation delay={100}>
                    <MarkdownText
                        text={description}
                        className="text-lg leading-relaxed text-neutral-700 mb-6"
                    />
                </ScrollAnimation>

                <ScrollAnimation delay={200}>
                    <p className="text-base font-semibold text-neutral-900 mb-4">
                        JM1 continuously:
                    </p>
                    <ul className="space-y-3 mb-8">
                        {capabilities.map((capability, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                <span className="text-neutral-700 leading-relaxed">{capability}</span>
                            </li>
                        ))}
                    </ul>
                </ScrollAnimation>

                <ScrollAnimation delay={300}>
                    <MarkdownText
                        text={closing}
                        className="text-lg leading-relaxed text-neutral-700"
                    />
                </ScrollAnimation>

                {/* Separator line */}
                <div className="mt-12 border-t border-neutral-300" />
            </div>
        </div>
    )
}
