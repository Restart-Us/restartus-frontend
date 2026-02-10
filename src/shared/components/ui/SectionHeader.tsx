'use client'

import React from 'react'
import Image from 'next/image'
import { ScrollAnimation } from './ScrollAnimation'
import { MarkdownText } from './MarkdownText'

interface SectionHeaderProps {
    title: string
    image?: string
    description?: string
    layout?: 'stack' | 'side-by-side'
}

/**
 * SectionHeader component for rendering section headers with optional images.
 * Supports two layouts:
 * - 'stack': Image above, text below
 * - 'side-by-side': Image and text side-by-side (2 columns)
 * 
 * @param title - Section title
 * @param image - Optional image URL
 * @param description - Optional description text (supports markdown)
 * @param layout - Layout style (default: 'stack')
 */
export function SectionHeader({ title, image, description, layout = 'stack' }: SectionHeaderProps) {
    if (layout === 'side-by-side' && image) {
        return (
            <div className="relative w-full mb-12 flex flex-col items-center md:items-start section-header">
                {/* Image Container - Full Width of Parent, Variable Height based on Aspect Ratio */}
                <div className="relative w-full aspect-video md:aspect-[21/9]">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-contain" // Changed to contain to show full image without cropping
                        priority
                    />
                </div>

                {/* Content - Below image without card styling, aligned with grid */}
                <div className="relative w-full px-0 mt-8 md:mt-12 pointer-events-none">
                    <ScrollAnimation className="max-w-4xl pointer-events-auto">
                        <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight mb-6">
                            {title}
                        </h2>
                        <div className="w-24 h-1 bg-red-600 mb-6" />
                        {description && (
                            <MarkdownText
                                text={description}
                                className="text-lg text-neutral-700 leading-relaxed"
                            />
                        )}
                    </ScrollAnimation>
                </div>
            </div>
        )
    }

    // Default Stack Layout
    return (
        <div className="flex flex-col gap-8 mb-12">
            {image && (
                <ScrollAnimation className="relative w-full h-[400px] md:h-[500px] mb-8 overflow-hidden rounded-sm">
                    <Image src={image} alt={title} fill className="object-cover" />
                </ScrollAnimation>
            )}
            <ScrollAnimation delay={100}>
                <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight mb-8">
                    {title}
                </h2>
                <div className="w-24 h-1 bg-red-600 mb-8" />
                <MarkdownText text={description} className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-4xl" />
            </ScrollAnimation>
        </div>
    )
}
