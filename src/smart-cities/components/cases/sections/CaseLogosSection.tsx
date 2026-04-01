'use client'

import React from 'react'
import Image from 'next/image'

interface CaseLogosSectionProps {
    title: string
    description?: string
    logos: { src: string; alt: string; darkBg?: boolean }[]
}

export function CaseLogosSection({ title, description, logos }: CaseLogosSectionProps) {
    return (
        <div className="w-full bg-gray-50 border-b border-neutral-100">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-12">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                    {title}
                </h2>

                {description && (
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                        {description}
                    </p>
                )}

                {/* Mobile: horizontal scroll carousel — Desktop: wrap */}
                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:flex-wrap md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {logos.map((logo, index) => (
                        <div
                            key={index}
                            className={`snap-start flex-shrink-0 border border-neutral-200 px-6 py-4 flex items-center justify-center ${
                                logo.darkBg ? 'bg-neutral-800' : 'bg-white'
                            }`}
                        >
                            <div className="relative h-12 w-32">
                                <Image
                                    src={logo.src}
                                    alt={logo.alt}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
