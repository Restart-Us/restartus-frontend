'use client'

import React from 'react'
import { ChevronRight } from 'lucide-react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface SolutionIntroProps {
    intro: {
        title: string
        description: string
        bullets?: string[]
        closing?: string
    }
}

/**
 * SolutionIntro component renders the introduction section with
 * title, description, optional bullets, and closing text.
 */
export function SolutionIntro({ intro }: SolutionIntroProps) {
    return (
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 text-black border-b border-neutral-100">
            <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-neutral-900 mb-12 leading-snug max-w-4xl">
                    {intro.title}
                </h2>
            </ScrollAnimation>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-8 intro-section-content">
                <ScrollAnimation delay={100}>
                    <MarkdownText text={intro.description} className="text-lg text-neutral-700 leading-relaxed" />
                </ScrollAnimation>

                {intro.bullets && (
                    <ScrollAnimation delay={300}>
                        <div className="bg-neutral-50 p-8 border-l-4 border-red-600">
                            <ul className="flex flex-col gap-4">
                                {intro.bullets.map((bullet, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-neutral-800 font-medium">
                                        <ChevronRight className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                        {bullet}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </ScrollAnimation>
                )}
            </div>

            {intro.closing && (
                <ScrollAnimation delay={200}>
                    <MarkdownText
                        text={intro.closing}
                        className="text-lg md:text-xl text-neutral-800 leading-relaxed font-medium mt-4 border-t border-neutral-100 pt-4"
                    />
                </ScrollAnimation>
            )}
        </div>
    )
}
