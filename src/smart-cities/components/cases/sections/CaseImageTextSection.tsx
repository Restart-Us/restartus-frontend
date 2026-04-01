'use client'

import React from 'react'
import Image from 'next/image'
import { FiChevronRight } from 'react-icons/fi'
import { RichText } from '../utils/richText'

interface CaseImageTextSectionProps {
    title: string
    description: string
    image: string
    logoOverlay?: string
    bullets?: string[]
    closing?: string
    bg?: 'white' | 'gray'
}

export function CaseImageTextSection({
    title,
    description,
    image,
    logoOverlay,
    bullets,
    closing,
    bg = 'white',
}: CaseImageTextSectionProps) {
    const bgClass = bg === 'gray' ? 'bg-gray-50' : 'bg-white'

    return (
        <div className={`w-full border-b border-neutral-100 ${bgClass}`}>
            <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    {/* Text - always first in DOM for SEO, order-2 on mobile to show image first */}
                    <div className="order-2 md:order-1">
                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">
                            {title}
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            <RichText text={description} />
                        </p>

                        {bullets && bullets.length > 0 && (
                            <ul className="flex flex-col gap-3 mb-6">
                                {bullets.map((bullet, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed"><RichText text={bullet} /></span>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {closing && (
                            <p className="text-lg text-gray-700 leading-relaxed mt-4 italic">
                                <RichText text={closing} />
                            </p>
                        )}
                    </div>

                    {/* Image - order-1 on mobile (shown first) */}
                    <div className="order-1 md:order-2 relative w-full h-[300px] md:h-[500px]">
                        <Image
                            src={image}
                            alt={title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                        {logoOverlay && (
                            <div className="absolute bottom-4 left-4 bg-white p-3 shadow-lg">
                                <div className="relative w-[140px] h-[48px]">
                                    <Image
                                        src={logoOverlay}
                                        alt="Partner logo"
                                        fill
                                        sizes="140px"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
