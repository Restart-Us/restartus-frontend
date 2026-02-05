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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-8 section-header">
                <ScrollAnimation className="flex flex-col gap-6">
                    <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight">
                        {title}
                    </h2>
                    <div className="w-24 h-1 bg-red-600" />
                    <MarkdownText text={description} className="text-lg md:text-xl text-neutral-600 leading-relaxed" />
                </ScrollAnimation>

                <ScrollAnimation delay={200} className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
                    {/* Decorative Background - Offset from image */}
                    <div className="absolute top-8 -right-8 w-full h-full bg-neutral-100 z-0" />
                    <div className="absolute bottom-8 -left-8 w-2/3 h-2/3 bg-red-50/50 z-0" />

                    <Image src={image} alt={title} fill className="object-contain relative z-10" />
                </ScrollAnimation>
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
