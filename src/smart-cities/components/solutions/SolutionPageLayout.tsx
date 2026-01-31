'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronRight, Check } from 'lucide-react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/shared/components/ui/accordion'
import { Header } from '../header'
import { Footer } from '@/shared/components/footer'
import { SolutionContent } from '../../data/solutions-content'

interface SolutionPageLayoutProps {
    content: SolutionContent
}

// Helper to render bold text from **text**
const MarkdownText = ({ text, className = "" }: { text?: string; className?: string }) => {
    if (!text) return null

    // Split by newlines first for paragraphs
    const paragraphs = text.split('\n').filter(p => p.trim() !== '')

    return (
        <div className={`flex flex-col gap-4 ${className}`}>
            {paragraphs.map((paragraph, pIdx) => {
                // Split by ** for bold
                const parts = paragraph.split(/(\*\*.*?\*\*)/g)
                return (
                    <p key={pIdx}>
                        {parts.map((part, i) => {
                            if (part.startsWith('**') && part.endsWith('**')) {
                                return <strong key={i} className="font-bold text-neutral-900">{part.slice(2, -2)}</strong>
                            }
                            return <span key={i}>{part}</span>
                        })}
                    </p>
                )
            })}
        </div>
    )
}

const GenericTable = ({ headers, rows }: { headers: string[], rows: string[][] }) => {
    return (
        <div className="overflow-x-auto w-full mt-8 mb-8">
            <table className="w-full min-w-[800px] border-collapse bg-white shadow-sm">
                <thead>
                    <tr className="bg-neutral-900 text-white">
                        {headers.map((h, i) => (
                            <th key={i} className={`p-6 text-left text-sm font-bold uppercase tracking-wider ${i > 0 ? 'border-l border-neutral-700' : ''} ${i === headers.length - 1 && headers.length === 3 ? 'bg-red-700 border-l-red-800' : ''}`}>
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, idx) => (
                        <tr key={idx} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                            {row.map((cell, cIdx) => (
                                <td key={cIdx} className={`p-6 ${cIdx === 0 ? 'text-neutral-900 font-bold' : 'text-neutral-600'} ${cIdx < row.length - 1 ? 'border-r border-neutral-100' : ''} ${cIdx === row.length - 1 && row.length === 3 ? 'bg-red-50/10 font-medium border-l-4 border-l-transparent hover:border-l-red-600 transition-all text-neutral-900' : ''}`}>
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

const SectionHeader = ({ title, image, description, layout = 'stack' }: { title: string, image?: string, description?: string, layout?: 'stack' | 'side-by-side' }) => {
    if (layout === 'side-by-side' && image) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
                <div className="flex flex-col gap-6">
                    <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight">
                        {title}
                    </h2>
                    <div className="w-24 h-1 bg-red-600" />
                    <MarkdownText text={description} className="text-lg md:text-xl text-neutral-600 leading-relaxed" />
                </div>
                <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
                    {/* Decorative Background - Offset from image */}
                    <div className="absolute top-8 -right-8 w-full h-full bg-neutral-100 z-0" />
                    <div className="absolute bottom-8 -left-8 w-2/3 h-2/3 bg-red-50/50 z-0" />

                    <Image src={image} alt={title} fill className="object-contain relative z-10" />
                </div>
            </div>
        )
    }

    // Default Stack Layout
    return (
        <div className="flex flex-col gap-8 mb-12">
            {image && (
                <div className="relative w-full h-[400px] md:h-[500px] mb-8 overflow-hidden rounded-sm">
                    <Image src={image} alt={title} fill className="object-contain" />
                </div>
            )}
            <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight">
                {title}
            </h2>
            <div className="w-24 h-1 bg-red-600" />
            <MarkdownText text={description} className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-4xl" />
        </div>
    )
}

export function SolutionPageLayout({ content }: SolutionPageLayoutProps) {
    return (
        <div className="w-full bg-white animate-fade-in pb-0 flex flex-col min-h-screen">
            {/* 1. HERO SECTION */}
            <div className="relative w-full h-[80vh] flex items-start pt-24 md:pt-32 pb-12">
                <Header className="absolute top-0 left-0 z-50 w-full" />
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={content.hero.image}
                        alt={content.hero.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                </div>

                <div className="relative z-10 w-full max-w-[1120px] mx-auto px-4 md:px-8 text-white">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
                            {content.hero.title}
                        </h1>

                        <MarkdownText text={content.hero.subtitle} className="text-xl md:text-2xl font-light text-white/90 leading-relaxed mb-10 max-w-3xl" />

                        <button className="bg-white text-black px-10 py-4 font-bold text-sm uppercase tracking-widest hover:bg-neutral-200 transition-colors duration-200 mt-8">
                            BOOK A DEMO
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. INTRO SECTION */}
            <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-20 text-black border-b border-neutral-100">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 leading-tight max-w-4xl">
                    {content.intro.title}
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
                    <MarkdownText text={content.intro.description} className="text-lg text-neutral-700 leading-relaxed" />

                    {content.intro.bullets && (
                        <div className="bg-neutral-50 p-8 border-l-4 border-red-600">
                            <ul className="flex flex-col gap-4">
                                {content.intro.bullets.map((bullet, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-neutral-800 font-medium">
                                        <ChevronRight className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                        {bullet}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {content.intro.closing && (
                    <MarkdownText text={content.intro.closing} className="text-lg md:text-xl text-neutral-800 leading-relaxed font-medium mt-12 border-t border-neutral-100 pt-12" />
                )}
            </div>

            {/* 3. COMPARISON SECTION / SECTION A */}
            {content.comparison && (
                <div className="w-full bg-neutral-50 py-24 text-black border-b border-neutral-200">
                    <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                        <SectionHeader
                            title={content.comparison.title}
                            image={content.comparison.image}
                            description={content.comparison.description}
                            layout="side-by-side"
                        />

                        <GenericTable headers={content.comparison.headers} rows={content.comparison.rows} />

                        {content.comparison.closing && (
                            <MarkdownText text={content.comparison.closing} className="text-lg font-bold text-neutral-900 mt-8" />
                        )}
                    </div>
                </div>
            )}

            {/* 4. MAIN FEATURES / CORE ENGINES */}
            {content.mainFeatures && (
                <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-24 text-black">
                    <SectionHeader
                        title={content.mainFeatures.title}
                        image={content.mainFeatures.image}
                        description={content.mainFeatures.description}
                        layout="side-by-side"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                        {content.mainFeatures.items.map((item, idx) => (
                            <div key={idx} className="group p-8 border border-neutral-200 hover:border-red-600 transition-colors duration-300 bg-white">
                                {item.icon && (
                                    <div className="text-3xl text-red-600 mb-6 group-hover:scale-110 transition-transform duration-300 origin-left">
                                        {item.icon}
                                    </div>
                                )}
                                <h3 className="text-xl font-bold text-neutral-900 mb-4 group-hover:text-red-600 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                    {content.mainFeatures.closing && (
                        <MarkdownText text={content.mainFeatures.closing} className="text-lg font-medium text-neutral-900 mt-12" />
                    )}
                </div>
            )}

            {/* 5. TECHNICAL CAPABILITIES (Optional - DaaS) */}
            {content.technicalCapabilities && (
                <div className="w-full bg-neutral-900 py-24 text-white">
                    <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                        {content.technicalCapabilities.image && (
                            <div className="relative w-full h-[400px] mb-12 overflow-hidden rounded-sm">
                                <Image src={content.technicalCapabilities.image} alt={content.technicalCapabilities.title} fill className="object-cover" />
                            </div>
                        )}
                        <h2 className="text-3xl md:text-4xl font-semibold mb-16">
                            {content.technicalCapabilities.title}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {content.technicalCapabilities.groups.map((group, idx) => (
                                <div key={idx}>
                                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                                        <Check className="w-6 h-6 text-red-500" />
                                        {group.title}
                                    </h3>
                                    <ul className="space-y-4">
                                        {group.items.map((item, i) => (
                                            <li key={i} className="text-neutral-400 text-sm leading-relaxed border-l border-neutral-800 pl-4">
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* 6. APPLICATIONS (Accordion + Image Layout) */}
            {content.applications && (
                <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-24 text-black">
                    <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-16 text-center">
                        {content.applications.title}
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        {/* List Column (Accordion) */}
                        <div className={`w-full ${content.applications.image ? 'order-2 lg:order-1' : ''}`}>
                            <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
                                {content.applications.items.map((app, idx) => (
                                    <AccordionItem key={idx} value={`item-${idx}`} className="border-b border-neutral-200">
                                        <AccordionTrigger className="hover:no-underline hover:text-red-600 transition-colors py-6 group">
                                            <div className="flex items-center gap-4 text-left">
                                                {app.icon && (
                                                    <div className="text-2xl text-red-600 shrink-0 group-hover:scale-110 transition-transform">
                                                        {app.icon}
                                                    </div>
                                                )}
                                                <span className="text-xl font-bold text-neutral-900 group-hover:text-red-600 transition-colors">
                                                    {app.title}
                                                </span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <ul className="space-y-3 pb-6 pl-2">
                                                {app.items.map((item, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-neutral-600">
                                                        <div className="w-1.5 h-1.5 bg-red-600 mt-2 shrink-0 rounded-full" />
                                                        <span className="text-lg leading-relaxed">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>

                        {/* Image Column (if exists) */}
                        {content.applications.image && (
                            <div className="order-1 lg:order-2 lg:sticky lg:top-24 h-fit">
                                <div className="relative w-full h-[400px] lg:h-[600px]">
                                    {/* Decorative Background - Offset from image */}
                                    <div className="absolute top-8 -right-8 w-full h-full bg-neutral-100 z-0" />
                                    <div className="absolute bottom-8 -left-8 w-2/3 h-2/3 bg-red-50/50 z-0" />

                                    {/* Image */}
                                    <Image
                                        src={content.applications.image}
                                        alt={content.applications.title}
                                        fill
                                        className="object-contain relative z-10"
                                        priority
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* 7. OUTCOMES */}
            {content.policyOutcomes && (
                <div className="w-full bg-neutral-50 py-24 border-t border-neutral-200 text-black">
                    <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                        <SectionHeader title={content.policyOutcomes.title} image={'image' in content.policyOutcomes ? content.policyOutcomes.image : undefined} />

                        {/* If Table */}
                        {'table' in content.policyOutcomes && (
                            // @ts-ignore - Guarded check
                            <GenericTable headers={content.policyOutcomes.table.headers} rows={content.policyOutcomes.table.rows} />
                        )}

                        {/* Generic Table Section check from new interface */}
                        {'headers' in content.policyOutcomes && (
                            // @ts-ignore
                            <GenericTable headers={content.policyOutcomes.headers} rows={content.policyOutcomes.rows} />
                        )}

                        {/* If Text Content (JobMod) */}
                        {'content' in content.policyOutcomes && (
                            // @ts-ignore
                            <MarkdownText text={content.policyOutcomes.content} className="text-xl text-neutral-800 leading-relaxed font-medium text-center max-w-4xl mx-auto" />
                        )}

                        {content.policyOutcomes.closing && (
                            <MarkdownText text={content.policyOutcomes.closing} className="text-lg font-bold text-neutral-900 mt-12 text-center" />
                        )}
                    </div>
                </div>
            )}

            <Footer />
        </div>
    )
}
