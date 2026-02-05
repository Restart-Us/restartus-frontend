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
            <div className="relative w-full h-[500px] md:h-[650px] mb-12 section-header">
                {/* Background Image - Full Width */}
                <div className="absolute inset-0 w-full h-full">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Gradient Overlay for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
                </div>

                {/* Content Card - Overlaid on Left */}
                <div className="relative h-full flex items-center px-4 md:px-8">
                    <ScrollAnimation className="bg-white/95 backdrop-blur-sm p-8 md:p-12 max-w-xl shadow-2xl">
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
                    <Image src={image} alt={title} fill className="object-contain" />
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
