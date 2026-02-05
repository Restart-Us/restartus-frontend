'use client'

import React from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Header } from '@/smart-cities/components/header'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface SolutionHeroProps {
    hero: {
        title: string
        subtitle: string
        image: string
    }
}

/**
 * SolutionHero component renders the hero section with background image,
 * title, subtitle, and CTA button.
 */
export function SolutionHero({ hero }: SolutionHeroProps) {
    const t = useTranslations('Solutions')

    return (
        <div className="relative w-full flex items-start pt-24 md:pt-32 pb-12">
            <Header className="absolute top-0 left-0 z-50 w-full" />

            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={hero.image}
                    alt={hero.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            </div>

            <div className="relative z-10 w-full max-w-[1120px] mx-auto px-4 md:px-8 text-white">
                <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
                        {hero.title}
                    </h1>

                    <div className="animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-200">
                        <MarkdownText
                            text={hero.subtitle}
                            className="text-xl md:text-2xl font-light text-white/90 leading-relaxed mb-10 max-w-3xl"
                        />
                    </div>

                    <button className="bg-white text-black px-10 py-4 font-bold text-sm uppercase tracking-widest hover:bg-neutral-200 transition-colors duration-200 mt-8 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-300">
                        {t('bookDemo')}
                    </button>
                </div>
            </div>
        </div>
    )
}
