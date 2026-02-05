'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next-intl/link'
import { useTranslations } from 'next-intl'
import { ArrowRight, ChevronRight, Check } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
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

// Helper for scroll animations
const ScrollAnimation = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
        rootMargin: '-50px 0px',
    })

    // Use animationDelay for CSS animations from tailwindcss-animate
    // animationFillMode: 'both' ensures the element stays in the 'from' state (0% keyframe) during the delay
    const style: React.CSSProperties = delay ? {
        animationDelay: `${delay}ms`,
        animationFillMode: 'both'
    } : {
        animationFillMode: 'both' // Always ensure fill mode to prevent flash
    }

    return (
        <div
            ref={ref}
            style={style}
            className={`${inView ? 'animate-in fade-in slide-in-from-bottom-8 duration-700' : 'invisible'} ${className}`}
        >
            {children}
        </div>
    )
}

// Helper to render bold text from **text** and ### headers
const MarkdownText = ({ text, className = "" }: { text?: string; className?: string }) => {
    if (!text) return null

    // Split by newlines first for paragraphs
    const lines = text.split('\n')

    // Default color if not provided
    const baseColor = className.includes('text-') ? '' : 'text-neutral-600'

    return (
        <div className={`flex flex-col gap-4 ${baseColor} ${className}`}>
            {lines.map((line, idx) => {
                const trimmedLine = line.trim()
                if (!trimmedLine) return null

                // Header detection
                if (trimmedLine.startsWith('### ')) {
                    const content = trimmedLine.replace('### ', '')
                    return (
                        <h3 key={idx} className="text-xl font-bold text-neutral-900 mt-2 mb-1">
                            {content.split(/(\*\*.*?\*\*)/g).map((part, i) => {
                                if (part.startsWith('**') && part.endsWith('**')) {
                                    return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>
                                }
                                return <span key={i}>{part}</span>
                            })}
                        </h3>
                    )
                }

                // Paragraph
                const parts = trimmedLine.split(/(\*\*.*?\*\*)/g)
                return (
                    <p key={idx} className="leading-relaxed">
                        {parts.map((part, i) => {
                            if (part.startsWith('**') && part.endsWith('**')) {
                                // Bold text should inherit color but be bolder? Or explicit?
                                // Usually bold text is darker (neutral-900) vs body (neutral-600).
                                // If base is white/90, bold should probably be white.
                                // If base is neutral-600, bold is neutral-900.
                                // I will force neutral-900 ONLY if we differ?
                                // "Needs clear color" for Hero. Hero is white.
                                // If I force neutral-900, Hero bold will be black on dark bg. BAD.
                                // I should let bold inherit or use `font-bold` only.
                                // Markdown requests bold. `strong` default is just bold.
                                // I will use `font-bold` and remove `text-neutral-900` to allow inheritance.
                                return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-8 section-header">
                <ScrollAnimation className="flex flex-col gap-6">
                    <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight">
                        {title}
                    </h2>
                    <div className="w-24 h-1 bg-red-600" />
                    <MarkdownText text={description} className="text-lg md:text-xl text-neutral-600 leading-relaxed" />
                </ScrollAnimation>

                <ScrollAnimation delay={200} className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
                    {/* Decorative Background - Offset from image */}
                    <div className="absolute top-8 -right-8 w-full h-full bg-neutral-100 z-0" />
                    <div className="absolute bottom-8 -left-8 w-2/3 h-2/3 bg-red-50/50 z-0" />

                    <Image src={image} alt={title} fill className="object-contain relative z-10" />
                </ScrollAnimation>
            </div>
        )
    }

    // Default Stack Layout
    return (
        <div className="flex flex-col gap-8 mb-12">
            {image && (
                <ScrollAnimation className="relative w-full h-[400px] md:h-[500px] mb-8 overflow-hidden rounded-sm">
                    <Image src={image} alt={title} fill className="object-contain" />
                </ScrollAnimation>
            )}
            <ScrollAnimation delay={100}>
                <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight mb-8">
                    {title}
                </h2>
                <div className="w-24 h-1 bg-red-600 mb-8" />
                <MarkdownText text={description} className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-4xl" />
            </ScrollAnimation>
        </div>
    )
}



export function SolutionPageLayout({ content }: SolutionPageLayoutProps) {
    const t = useTranslations('Solutions')

    return (
        <div className="w-full bg-white animate-fade-in pb-0 flex flex-col min-h-screen">
            {/* 1. HERO SECTION */}
            <div className="relative w-full  flex items-start pt-24 md:pt-32 pb-12">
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
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000">
                            {content.hero.title}
                        </h1>

                        <div className="animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-200">
                            <MarkdownText text={content.hero.subtitle} className="text-xl md:text-2xl font-light text-white/90 leading-relaxed mb-10 max-w-3xl" />
                        </div>

                        <button className="bg-white text-black px-10 py-4 font-bold text-sm uppercase tracking-widest hover:bg-neutral-200 transition-colors duration-200 mt-8 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-300">
                            {t('bookDemo')}
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. INTRO SECTION */}
            <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 text-black border-b border-neutral-100">
                <ScrollAnimation>
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 leading-tight max-w-4xl">
                        {content.intro.title}
                    </h2>
                </ScrollAnimation>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-8 intro-section-content">
                    <ScrollAnimation delay={100}>
                        <MarkdownText text={content.intro.description} className="text-lg text-neutral-700 leading-relaxed" />
                    </ScrollAnimation>

                    {content.intro.bullets && (
                        <ScrollAnimation delay={300}>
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
                        </ScrollAnimation>
                    )}
                </div>

                {content.intro.closing && (
                    <ScrollAnimation delay={200}>
                        <MarkdownText text={content.intro.closing} className="text-lg md:text-xl text-neutral-800 leading-relaxed font-medium mt-4 border-t border-neutral-100 pt-4" />
                    </ScrollAnimation>
                )}
            </div>

            {/* 4. COMPARISON SECTION (Moved up) */}
            {content.comparison && (
                <div className="w-full bg-neutral-50 py-8 text-black border-b border-neutral-200">
                    <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                        {/* Header handles its own animation splits */}
                        <SectionHeader
                            title={content.comparison.title}
                            image={content.comparison.image}
                            description={content.comparison.description}
                            layout="side-by-side"
                        />

                        <ScrollAnimation delay={200}>
                            <GenericTable headers={content.comparison.headers} rows={content.comparison.rows} />
                        </ScrollAnimation>

                        {content.comparison.closing && (
                            <ScrollAnimation delay={300}>
                                <MarkdownText text={content.comparison.closing} className="text-lg font-bold text-neutral-900 mt-8" />
                            </ScrollAnimation>
                        )}
                    </div>
                </div>
            )}

            {/* 3. APPLICATIONS */}
            {content.applications && (
                <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 text-black border-b border-neutral-100">
                    {content.applications.title && (
                        <SectionHeader
                            title={content.applications.title}
                            description={content.applications.description}
                            layout="stack"
                        />
                    )}

                    <div className="flex flex-col w-full applications-content">
                        {content.applications.items.map((app, idx) => (
                            <React.Fragment key={idx}>
                                <ScrollAnimation className="w-full">
                                    <div className="py-8 md:py-8">
                                        {/* Header: Icon + Title */}
                                        <div className="flex items-center gap-6 mb-8">
                                            {app.icon && (
                                                <div className="text-3xl text-red-600 shrink-0">
                                                    {app.icon}
                                                </div>
                                            )}
                                            <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 leading-tight">
                                                {app.title}
                                            </h3>
                                        </div>

                                        {/* Description */}
                                        {app.description && (
                                            <MarkdownText text={app.description} className="text-lg text-neutral-700 mb-8 max-w-4xl" />
                                        )}

                                        {/* Image inside item (if exists) */}
                                        {app.image && (
                                            <div className="mb-10 relative w-full h-[300px] md:h-[500px] rounded-sm overflow-hidden shadow-sm">
                                                <Image
                                                    src={app.image}
                                                    alt={app.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}

                                        {/* Primary List (Core Functions) */}
                                        <div className="mb-8">
                                            <h4 className="text-lg font-bold text-neutral-900 mb-4 uppercase tracking-wider text-sm text-neutral-500">
                                                {idx === 0 ? "Core Functions" : "Key Functions"}
                                            </h4>
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                                                {app.items.map((item, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-neutral-700">
                                                        <div className="w-1.5 h-1.5 bg-red-600 mt-2.5 shrink-0 rounded-full" />
                                                        <span className="text-lg leading-relaxed">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Secondary List (Deployment/Use Cases) */}
                                        {app.secondaryList && (
                                            <div className="mb-10">
                                                <h4 className="text-lg font-bold text-neutral-900 mb-4 uppercase tracking-wider text-sm text-neutral-500">{app.secondaryList.title}</h4>
                                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                                                    {app.secondaryList.items.map((item, i) => (
                                                        <li key={i} className="flex items-start gap-3 text-neutral-700">
                                                            <div className="w-1.5 h-1.5 bg-red-600 mt-2.5 shrink-0 rounded-full" />
                                                            <span className="text-lg leading-relaxed">{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {/* Table (Technical) - Simpler aesthetics */}
                                        {app.table && (
                                            <div className="mb-8 mt-8">
                                                {app.table.title && (
                                                    <h4 className="text-lg font-bold text-neutral-900 mb-4">{app.table.title}</h4>
                                                )}
                                                <div className="overflow-x-auto border border-neutral-200 rounded-sm">
                                                    <table className="w-full text-left bg-white">
                                                        <thead>
                                                            <tr className="bg-neutral-50 border-b border-neutral-200">
                                                                {app.table.headers.map((h, i) => (
                                                                    <th key={i} className="px-6 py-8 text-sm font-semibold text-neutral-900 uppercase tracking-wider">
                                                                        {h}
                                                                    </th>
                                                                ))}
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-neutral-100">
                                                            {app.table.rows.map((row, rIdx) => (
                                                                <tr key={rIdx} className="hover:bg-neutral-50/30">
                                                                    {row.map((cell, cIdx) => (
                                                                        <td key={cIdx} className={`px-6 py-8 text-neutral-700 ${cIdx === 0 ? 'font-medium text-neutral-900' : ''}`}>
                                                                            {cell}
                                                                        </td>
                                                                    ))}
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        )}

                                        {/* Closing Outcome */}
                                        {app.closing && (
                                            <div className="mt-8 pt-4">
                                                <MarkdownText text={app.closing} className="text-xl font-bold text-neutral-900 leading-relaxed" />
                                            </div>
                                        )}
                                    </div>
                                </ScrollAnimation>

                                {/* Divider between items */}
                                {idx < content.applications.items.length - 1 && (
                                    <div className="w-full h-px bg-neutral-200 my-8" />
                                )}
                            </React.Fragment>
                        ))}
                    </div>


                    {content.applications.closing && (
                        <ScrollAnimation delay={200}>
                            <MarkdownText text={content.applications.closing} className="text-xl text-neutral-800 leading-relaxed font-medium mt-16 max-w-4xl" />
                        </ScrollAnimation>
                    )}
                </div>
            )}


            {/* 5. MAIN FEATURES / CORE ENGINES */}
            {
                content.mainFeatures && (
                    <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 main-features text-black">
                        <SectionHeader
                            title={content.mainFeatures.title}
                            image={content.mainFeatures.image}
                            description={content.mainFeatures.description}
                            layout="side-by-side"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                            {content.mainFeatures.items.map((item, idx) => (
                                <ScrollAnimation key={idx} delay={idx * 100}>
                                    <div className="group p-8 border border-neutral-200 hover:border-red-600 transition-colors duration-300 bg-white h-full">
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
                                </ScrollAnimation>
                            ))}
                        </div>
                        {content.mainFeatures.closing && (
                            <ScrollAnimation delay={200}>
                                <MarkdownText text={content.mainFeatures.closing} className="text-lg font-medium text-neutral-900 mt-12" />
                            </ScrollAnimation>
                        )}
                    </div>
                )
            }

            {/* 6. TECHNICAL CAPABILITIES (Optional - DaaS) */}
            {
                content.technicalCapabilities && (
                    <div className="w-full bg-neutral-900 technical-capabilities py-8 text-white">
                        <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                            {content.technicalCapabilities.image && (
                                <ScrollAnimation>
                                    <div className="relative w-full h-[400px] mb-12 overflow-hidden rounded-sm">
                                        <Image src={content.technicalCapabilities.image} alt={content.technicalCapabilities.title} fill className="object-cover" />
                                    </div>
                                </ScrollAnimation>
                            )}
                            <ScrollAnimation delay={100}>
                                <h2 className="text-3xl md:text-4xl font-semibold mb-8">
                                    {content.technicalCapabilities.title}
                                </h2>
                            </ScrollAnimation>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                                {content.technicalCapabilities.groups.map((group, idx) => (
                                    <ScrollAnimation key={idx} delay={200 + (idx * 100)}>
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-6 flex items-start gap-3">
                                                <Check className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                                                {group.title}
                                            </h3>
                                            <ul className="space-y-4">
                                                {group.items.map((item, i) => (
                                                    <li key={i} className="text-sm border-l border-neutral-800 pl-4">
                                                        <MarkdownText text={item} className="text-neutral-400 leading-relaxed" />
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </ScrollAnimation>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            }

            {/* 7. OUTCOMES */}
            {
                content.policyOutcomes && (
                    <div className="w-full bg-neutral-50 py-8 border-t border-neutral-200 text-black">
                        <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                            {/* Using explicit ScrollAnimation here since we might want distinct delay for table */}
                            <ScrollAnimation>
                                <SectionHeader title={content.policyOutcomes.title} image={'image' in content.policyOutcomes ? content.policyOutcomes.image : undefined} />
                            </ScrollAnimation>
                            {/* Generic Table Section check from new interface */}
                            {'headers' in content.policyOutcomes && (
                                // @ts-ignore
                                <ScrollAnimation delay={200}>
                                    <GenericTable headers={content.policyOutcomes.headers} rows={content.policyOutcomes.rows} />
                                </ScrollAnimation>
                            )}

                            {/* If Text Content (JobMod) */}
                            {'content' in content.policyOutcomes && (
                                // @ts-ignore
                                <ScrollAnimation delay={200}>
                                    <MarkdownText text={content.policyOutcomes.content} className="text-xl text-neutral-800 leading-relaxed font-medium text-center max-w-4xl mx-auto" />
                                </ScrollAnimation>
                            )}

                            {content.policyOutcomes.closing && (
                                <ScrollAnimation delay={300}>
                                    <MarkdownText text={content.policyOutcomes.closing} className="text-lg font-bold text-neutral-900 mt-12 text-center" />
                                </ScrollAnimation>
                            )}
                        </div>
                    </div>
                )
            }

            {/* 8. TECHNICAL ADVANTAGES (Table) */}
            {
                content.technicalAdvantages && (
                    <div className="w-full bg-white py-8 border-t border-neutral-200 text-black">
                        <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                            <ScrollAnimation>
                                <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-12 text-center">
                                    {content.technicalAdvantages.title}
                                </h2>
                            </ScrollAnimation>
                            <ScrollAnimation delay={200}>
                                {'headers' in content.technicalAdvantages && (
                                    // @ts-ignore
                                    <GenericTable headers={content.technicalAdvantages.headers} rows={content.technicalAdvantages.rows} />
                                )}
                            </ScrollAnimation>

                            {'closing' in content.technicalAdvantages && (
                                // @ts-ignore
                                <ScrollAnimation delay={300}>
                                    <MarkdownText text={content.technicalAdvantages.closing} className="text-lg md:text-xl font-medium text-neutral-900 mt-16 text-center max-w-4xl mx-auto" />
                                </ScrollAnimation>
                            )}
                        </div>
                    </div>
                )
            }

            <Footer />
        </div >
    )
}
