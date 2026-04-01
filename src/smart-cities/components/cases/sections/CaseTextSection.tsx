'use client'

import React from 'react'
import { FiChevronRight } from 'react-icons/fi'
import { RichText } from '../utils/richText'

interface CaseTextSectionProps {
    title: string
    description: string
    bullets?: string[]
    closing?: string
    bg?: 'white' | 'gray'
}

export function CaseTextSection({ title, description, bullets, closing, bg = 'white' }: CaseTextSectionProps) {
    return (
        <div className={`w-full border-b border-neutral-100 ${bg === 'gray' ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-12">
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
        </div>
    )
}
