'use client'

import React from 'react'
import Image from 'next/image'
import { ScrollAnimation } from '@/shared/components/ui/ScrollAnimation'
import { SectionHeader } from '@/shared/components/ui/SectionHeader'
import { MarkdownText } from '@/shared/components/ui/MarkdownText'

interface ApplicationItem {
    id?: number
    title: string
    description?: string
    icon?: React.ReactNode
    image?: string
    items: string[]
    secondaryList?: {
        title: string
        items: string[]
    }
    table?: {
        title?: string
        headers: string[]
        rows: string[][]
    }
    closing?: string
}

interface SolutionApplicationsProps {
    applications: {
        title?: string
        description?: string
        items: ApplicationItem[]
        closing?: string
    }
}

/**
 * SolutionApplications component renders the applications section
 * with detailed application items including icons, descriptions, lists, tables, and images.
 */
export function SolutionApplications({ applications }: SolutionApplicationsProps) {
    return (
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-8 py-8 text-black border-b border-neutral-100">
            {applications.title && (
                <SectionHeader
                    title={applications.title}
                    description={applications.description}
                    layout="stack"
                />
            )}

            <div className="flex flex-col w-full applications-content">
                {applications.items.map((app, idx) => (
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
                                        <h4 className="text-lg font-bold text-neutral-900 mb-4 uppercase tracking-wider text-sm text-neutral-500">
                                            {app.secondaryList.title}
                                        </h4>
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

                                {/* Table (Technical) */}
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
                        {idx < applications.items.length - 1 && (
                            <div className="w-full h-px bg-neutral-200 my-8" />
                        )}
                    </React.Fragment>
                ))}
            </div>

            {applications.closing && (
                <ScrollAnimation delay={200}>
                    <MarkdownText text={applications.closing} className="text-xl text-neutral-800 leading-relaxed font-medium mt-16 max-w-4xl" />
                </ScrollAnimation>
            )}
        </div>
    )
}
