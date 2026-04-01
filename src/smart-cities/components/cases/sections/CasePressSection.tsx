'use client'

import React from 'react'
import Image from 'next/image'
import { FiExternalLink } from 'react-icons/fi'
import { RichText } from '../utils/richText'

interface Article {
    title: string
    publication: string
    url: string
    image?: string
}

interface CasePressSectionProps {
    title: string
    description?: string
    articles: Article[]
}

export function CasePressSection({ title, description, articles }: CasePressSectionProps) {
    return (
        <div className="w-full bg-gray-50 border-b border-neutral-100">
            <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-12">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                    {title}
                </h2>

                {description && (
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                        <RichText text={description} />
                    </p>
                )}

                {/* Mobile: horizontal scroll; Desktop: grid */}
                <div className="flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
                    {articles.map((article, index) => (
                        <a
                            key={index}
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-shrink-0 w-72 md:w-auto bg-white border border-neutral-200 flex flex-col hover:border-neutral-400 hover:shadow-md transition-all duration-200 group"
                        >
                            {/* Thumbnail */}
                            {article.image ? (
                                <div className="relative w-full h-44 overflow-hidden">
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                            ) : (
                                <div className="w-full h-44 bg-neutral-100 flex items-center justify-center">
                                    <span className="text-neutral-400 text-sm font-medium uppercase tracking-wider">
                                        {article.publication}
                                    </span>
                                </div>
                            )}

                            {/* Text content */}
                            <div className="p-5 flex flex-col gap-2 flex-1">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600">
                                    {article.publication}
                                </p>
                                <p className="text-gray-900 font-medium leading-snug flex-1 group-hover:text-black text-sm">
                                    {article.title}
                                </p>
                                <div className="flex items-center gap-2 text-neutral-400 text-xs mt-2">
                                    <FiExternalLink className="w-3.5 h-3.5" />
                                    <span>Read article</span>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}
