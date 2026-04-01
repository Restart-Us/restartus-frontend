'use client'

import React from 'react'

/**
 * Renders a string that may contain **bold** markers.
 * Text wrapped in **double asterisks** is rendered as <strong>.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
    if (!text || !text.includes('**')) {
        return <span className={className}>{text}</span>
    }

    const parts = text.split(/(\*\*[^*]+\*\*)/g)

    return (
        <span className={className}>
            {parts.map((part, i) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={i}>{part.slice(2, -2)}</strong>
                }
                return <React.Fragment key={i}>{part}</React.Fragment>
            })}
        </span>
    )
}
