'use client'

import React from 'react'
import { Footer } from '@/shared/components/footer'
import { CaseHero } from './sections/CaseHero'
import { CaseTextSection } from './sections/CaseTextSection'
import { CaseImageTextSection } from './sections/CaseImageTextSection'
import { CaseTableSection } from './sections/CaseTableSection'
import { CaseLogosSection } from './sections/CaseLogosSection'
import { CasePressSection } from './sections/CasePressSection'
import Image from 'next/image'
import { FiChevronRight } from 'react-icons/fi'
import { RichText } from './utils/richText'

export type CaseSectionData =
    | { type: 'text'; title: string; description: string; bullets?: string[]; closing?: string; bg?: 'white' | 'gray' }
    | { type: 'image-text'; title: string; description: string; image: string; logoOverlay?: string; bullets?: string[]; closing?: string; bg?: 'white' | 'gray' }
    | { type: 'table'; title: string; description?: string; image?: string; headers: string[]; rows: string[][]; closing?: string; bg?: 'white' | 'gray' }
    | { type: 'logos'; title: string; description?: string; logos: { src: string; alt: string; darkBg?: boolean }[] }
    | { type: 'press'; title: string; description?: string; articles: { title: string; publication: string; url: string; image?: string }[] }
    | { type: 'dark'; title: string; description: string; image?: string; bullets?: string[]; closing?: string }

export interface CaseContent {
    slug: string
    hero: {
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
    sections: CaseSectionData[]
}

interface CasePageLayoutProps {
    content: CaseContent
}

export function CasePageLayout({ content }: CasePageLayoutProps) {
    return (
        <div className="w-full bg-white flex flex-col min-h-screen">
            <CaseHero {...content.hero} />

            {content.sections.map((section, index) => {
                switch (section.type) {
                    case 'text':
                        return (
                            <CaseTextSection
                                key={index}
                                title={section.title}
                                description={section.description}
                                bullets={section.bullets}
                                closing={section.closing}
                                bg={section.bg}
                            />
                        )
                    case 'image-text':
                        return (
                            <CaseImageTextSection
                                key={index}
                                title={section.title}
                                description={section.description}
                                image={section.image}
                                logoOverlay={section.logoOverlay}
                                bullets={section.bullets}
                                closing={section.closing}
                                bg={section.bg}
                            />
                        )
                    case 'table':
                        return (
                            <CaseTableSection
                                key={index}
                                title={section.title}
                                description={section.description}
                                image={section.image}
                                headers={section.headers}
                                rows={section.rows}
                                closing={section.closing}
                                bg={section.bg}
                            />
                        )
                    case 'logos':
                        return (
                            <CaseLogosSection
                                key={index}
                                title={section.title}
                                description={section.description}
                                logos={section.logos}
                            />
                        )
                    case 'press':
                        return (
                            <CasePressSection
                                key={index}
                                title={section.title}
                                description={section.description}
                                articles={section.articles}
                            />
                        )
                    case 'dark':
                        return (
                            <div key={index} className="w-full bg-black text-white py-16">
                                {section.image && (
                                    <div className="relative w-full h-[320px] md:h-[420px] overflow-hidden mb-12">
                                        <Image
                                            src={section.image}
                                            alt={section.title}
                                            fill
                                            className="object-cover opacity-60"
                                        />
                                    </div>
                                )}
                                <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                                    <h2 className="text-2xl md:text-3xl font-semibold mb-5">
                                        {section.title}
                                    </h2>
                                    <p className="text-lg text-white/80 leading-relaxed mb-8">
                                        <RichText text={section.description} />
                                    </p>
                                    {section.bullets && section.bullets.length > 0 && (
                                        <ul className="flex flex-col gap-3 mb-8">
                                            {section.bullets.map((bullet, bIdx) => (
                                                <li key={bIdx} className="flex items-start gap-3">
                                                    <FiChevronRight className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                                                    <span className="text-white/80 leading-relaxed"><RichText text={bullet} /></span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    {section.closing && (
                                        <p className="text-lg text-white/80 leading-relaxed mt-4 italic">
                                            <RichText text={section.closing} />
                                        </p>
                                    )}
                                </div>
                            </div>
                        )
                    default:
                        return null
                }
            })}

            <Footer />
        </div>
    )
}
