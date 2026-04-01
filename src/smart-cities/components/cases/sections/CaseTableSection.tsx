'use client'

import React from 'react'
import Image from 'next/image'
import { GenericTable } from '@/shared/components/ui/GenericTable'
import { RichText } from '../utils/richText'

interface CaseTableSectionProps {
    title: string
    description?: string
    image?: string
    headers: string[]
    rows: string[][]
    closing?: string
    bg?: 'white' | 'gray'
}

export function CaseTableSection({ title, description, image, headers, rows, closing, bg = 'white' }: CaseTableSectionProps) {
    return (
        <div className={`w-full border-b border-neutral-100 ${bg === 'gray' ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-12">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                    {title}
                </h2>

                {description && (
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        <RichText text={description} />
                    </p>
                )}

                {image && (
                    <div className="relative w-full h-[280px] md:h-[400px] overflow-hidden mb-8">
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                <GenericTable headers={headers} rows={rows} />

                {closing && (
                    <p className="text-lg text-gray-700 leading-relaxed mt-6">
                        <RichText text={closing} />
                    </p>
                )}
            </div>
        </div>
    )
}
