'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'
import { ChevronRight } from 'lucide-react'

interface JobModDesignProps {
    title: string
    description: string
    worksWith: string[]
    accessibility: string[]
    closing: string
}

/**
 * JobModDesign - Section about designing for real people and conditions
 * Shows accessibility features and inclusive design
 */
export function JobModDesign({ title, description, worksWith, accessibility, closing }: JobModDesignProps) {
    return (
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 text-black border-b border-neutral-100">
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
                    The experience is designed to work:
                </p>
                <ul className="space-y-3 mb-8">
                    {worksWith.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-neutral-700 leading-relaxed">{item}</span>
                        </li>
                    ))}
                </ul>
            </ScrollAnimation>

            <ScrollAnimation delay={300}>
                <p className="text-base font-semibold text-neutral-900 mb-4">
                    Accessibility by design:
                </p>
                <ul className="space-y-3 mb-8">
                    {accessibility.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-neutral-700 leading-relaxed">{item}</span>
                        </li>
                    ))}
                </ul>
            </ScrollAnimation>

            <ScrollAnimation delay={400}>
                <MarkdownText
                    text={closing}
                    className="text-lg leading-relaxed text-neutral-700"
                />
            </ScrollAnimation>

            {/* Separator line */}
            <div className="mt-12 border-t border-neutral-200" />
        </div>
    )
}
