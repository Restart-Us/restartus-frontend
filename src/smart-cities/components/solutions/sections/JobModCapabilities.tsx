'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'

interface Capability {
    title: string
    description: string
}

interface JobModCapabilitiesProps {
    title: string
    subtitle: string
    items: Capability[]
    closing: string
}

/**
 * JobModCapabilities - Section showing core user capabilities
 * Displays 5 main features users can access
 */
export function JobModCapabilities({ title, subtitle, items, closing }: JobModCapabilitiesProps) {
    return (
        <div className="w-full bg-neutral-50 py-8 text-black border-b border-neutral-200">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                <ScrollAnimation>
                    <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-bold mb-4 leading-tight">
                        {title}
                    </h2>
                    <h3 className="text-xl font-semibold text-neutral-700 mb-8">
                        {subtitle}
                    </h3>
                </ScrollAnimation>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {items.map((item, index) => (
                        <ScrollAnimation key={index} delay={index * 100}>
                            <div className="bg-white p-6 rounded-none border border-neutral-200 hover:border-red-600 transition-colors">
                                <h4 className="text-lg font-bold text-neutral-900 mb-3">
                                    {item.title}
                                </h4>
                                <p className="text-neutral-700 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>

                <ScrollAnimation delay={500}>
                    <p className="text-lg leading-relaxed text-neutral-700 text-center">
                        {closing}
                    </p>
                </ScrollAnimation>

                {/* Separator line */}
                <div className="mt-12 border-t border-neutral-300" />
            </div>
        </div>
    )
}
