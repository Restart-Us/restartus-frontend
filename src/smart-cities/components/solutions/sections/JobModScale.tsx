'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'
import { ChevronRight } from 'lucide-react'

interface JobModScaleProps {
    title: string
    description: string
    features: string[]
    deployments: string[]
    closing: string
}

/**
 * JobModScale - Section about platform scalability
 * Shows how JobMod scales to national infrastructure
 */
export function JobModScale({ title, description, features, deployments, closing }: JobModScaleProps) {
    return (
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 text-black border-b border-neutral-100">
            {/* Featured Video */}
            <ScrollAnimation>
                <div className="relative w-full aspect-video bg-black overflow-hidden mb-10">
                    <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
                        <source src="/videos/multi-agent.mp4" type="video/mp4" />
                    </video>
                </div>
            </ScrollAnimation>

            <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-bold mb-8 leading-tight">
                    {title}
                </h2>
            </ScrollAnimation>

            <ScrollAnimation delay={100}>
                <MarkdownText text={description} className="text-lg mb-6" />
            </ScrollAnimation>

            <ScrollAnimation delay={200}>
                <p className="text-base font-semibold text-neutral-900 mb-4">
                    The platform can be:
                </p>
                <ul className="space-y-3 mb-8">
                    {features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-neutral-700 leading-relaxed">{feature}</span>
                        </li>
                    ))}
                </ul>
            </ScrollAnimation>

            <ScrollAnimation delay={300}>
                <p className="text-base font-semibold text-neutral-900 mb-4">
                    Typical deployment models include:
                </p>
                <ul className="space-y-3 mb-8">
                    {deployments.map((deployment, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <ChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-neutral-700 leading-relaxed">{deployment}</span>
                        </li>
                    ))}
                </ul>
            </ScrollAnimation>

            <ScrollAnimation delay={400}>
                <MarkdownText text={closing} className="text-lg" />
            </ScrollAnimation>

            {/* Separator line */}
            <div className="mt-12 border-t border-neutral-200" />
        </div>
    )
}
