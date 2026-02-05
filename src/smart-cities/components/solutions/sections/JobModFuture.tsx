'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface JobModFutureProps {
    title: string
    description: string
    taglines: string[]
}

/**
 * JobModFuture - Final section with vision statement
 * Displays the future vision with 3 taglines
 */
export function JobModFuture({ title, description, taglines }: JobModFutureProps) {
    return (
        <div className="w-full bg-gradient-to-br from-neutral-900 to-neutral-800 py-10 text-white">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8 text-center">
                <ScrollAnimation>
                    <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-bold mb-6 leading-tight">
                        {title}
                    </h2>
                </ScrollAnimation>

                <ScrollAnimation delay={100}>
                    <MarkdownText
                        text={description}
                        className="text-lg mb-12 max-w-3xl mx-auto text-neutral-200"
                    />
                </ScrollAnimation>

                <ScrollAnimation delay={200}>
                    <div className="flex flex-col gap-4 items-center">
                        {taglines.map((tagline, index) => (
                            <p
                                key={index}
                                className="text-xl md:text-2xl font-bold text-white"
                            >
                                {tagline}
                            </p>
                        ))}
                    </div>
                </ScrollAnimation>
            </div>
        </div>
    )
}
