'use client'

import React from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { Header } from '@/smart-cities/components/header'
import { RichText } from '../utils/richText'

const CASE_LABELS: Record<string, { challenge: string; solution: string; result: string }> = {
    en: { challenge: 'Challenge', solution: 'Solution', result: 'Result' },
    pt: { challenge: 'Desafio', solution: 'Solução', result: 'Resultado' },
    es: { challenge: 'Desafío', solution: 'Solución', result: 'Resultado' },
    zh: { challenge: '挑战', solution: '解决方案', result: '成果' },
}

interface CaseHeroProps {
    title: string
    subtitle: string
    image: string
    products: string[]
    country?: string
    population?: string
    challenge: string
    solution: string
    result: string
}

export function CaseHero({
    title,
    subtitle,
    image,
    products,
    country,
    population,
    challenge,
    solution,
    result,
}: CaseHeroProps) {
    const locale = useLocale()
    const labels = CASE_LABELS[locale] ?? CASE_LABELS.en

    return (
        <div className="w-full">
            {/* Hero Image + overlaid content */}
            <div className="relative w-full min-h-[600px] lg:min-h-[680px] flex items-start pt-24 md:pt-32">
                <Header className="absolute top-0 left-0 z-50 w-full" />

                {/* Background Image with strong dark overlay */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/75" />
                </div>

                {/* Two-column grid: title left, stacked boxes right */}
                <div className="relative z-10 w-full max-w-[1120px] mx-auto px-4 md:px-8 pb-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

                        {/* Left: title, chips below title, subtitle */}
                        <div className="text-white order-1">
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                                {title}
                            </h1>

                            {/* Chips BELOW title */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {products.map((product, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider"
                                    >
                                        {product}
                                    </span>
                                ))}
                                {country && (
                                    <span className="px-3 py-1 bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
                                        {country}
                                    </span>
                                )}
                                {population && (
                                    <span className="px-3 py-1 bg-white/10 text-white/90 text-xs font-bold uppercase tracking-wider">
                                        Pop. {population}
                                    </span>
                                )}
                            </div>

                            <p className="text-lg md:text-xl font-light text-white/85 leading-relaxed">
                                {subtitle}
                            </p>
                        </div>

                        {/* Right: Challenge / Solution / Result stacked, white bg, overlaid on image */}
                        <div className="flex flex-col order-2">
                            <div className="bg-white px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
                                    {labels.challenge}
                                </p>
                                <p className="text-gray-900 text-sm leading-relaxed">
                                    <RichText text={challenge} />
                                </p>
                            </div>
                            <div className="bg-white border-t border-neutral-200 px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
                                    {labels.solution}
                                </p>
                                <p className="text-gray-900 text-sm leading-relaxed">
                                    <RichText text={solution} />
                                </p>
                            </div>
                            <div className="bg-white border-t border-neutral-200 px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">
                                    {labels.result}
                                </p>
                                <p className="text-gray-900 text-sm leading-relaxed">
                                    <RichText text={result} />
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
