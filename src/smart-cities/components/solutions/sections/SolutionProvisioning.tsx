'use client'

import React from 'react'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { ChevronRight } from 'lucide-react'

interface SolutionProvisioningProps {
    provisioning: {
        title: string
        items: string[]
    }
}

/**
 * SolutionProvisioning - Final section with dark gradient background
 * Similar to JobModFuture styling
 */
export function SolutionProvisioning({ provisioning }: SolutionProvisioningProps) {
    return (
        <div className="w-full bg-gradient-to-br from-neutral-900 to-neutral-800 py-10 text-white">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8 text-center">
                <ScrollAnimation>
                    <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-bold mb-6 leading-tight">
                        {provisioning.title}
                    </h2>
                </ScrollAnimation>

                <ScrollAnimation delay={100}>
                    <ul className="flex flex-col gap-4 items-center max-w-2xl mx-auto">
                        {provisioning.items.map((item, index) => (
                            <li key={index} className="flex items-start gap-3 text-left w-full">
                                <ChevronRight className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                                <span className="text-lg text-neutral-200 leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                </ScrollAnimation>
            </div>
        </div>
    )
}
