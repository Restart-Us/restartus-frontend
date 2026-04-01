'use client'

import React from 'react'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface JobModIntroProps {
    paragraphs: string[]
}

/**
 * JobModIntro - Custom intro section for JobMod with 3 paragraphs
 * Displays the opening narrative about JobMod
 */
export function JobModIntro({ paragraphs }: JobModIntroProps) {
    return (
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 text-black border-b border-neutral-100">
            {/* Featured Video */}
            <div className="relative w-full aspect-video bg-black overflow-hidden mb-10">
                <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
                    <source src="/videos/multi-agent.mp4" type="video/mp4" />
                </video>
            </div>

            <div className="flex flex-col gap-6 max-w-4xl">
                {paragraphs.map((paragraph, index) => (
                    <MarkdownText
                        key={index}
                        text={paragraph}
                        className="text-lg leading-relaxed text-neutral-700"
                    />
                ))}
            </div>

            {/* Separator line */}
            <div className="mt-12 border-t border-neutral-200" />
        </div>
    )
}
