'use client'

import React from 'react'

interface MarkdownTextProps {
    text?: string
    className?: string
}

/**
 * MarkdownText component that renders simple markdown-style text.
 * Supports:
 * - **bold text** syntax
 * - ### Header syntax
 * - Newlines for paragraphs
 * 
 * @param text - The markdown-style text to render
 * @param className - Additional CSS classes to apply
 */
export function MarkdownText({ text, className = "" }: MarkdownTextProps) {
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
