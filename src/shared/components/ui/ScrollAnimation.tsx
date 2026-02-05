'use client'

import React from 'react'
import { useInView } from 'react-intersection-observer'

interface ScrollAnimationProps {
    children: React.ReactNode
    className?: string
    delay?: number
}

/**
 * ScrollAnimation component that triggers fade-in and slide-up animations
 * when the element comes into view.
 * 
 * @param children - The content to animate
 * @param className - Additional CSS classes to apply
 * @param delay - Animation delay in milliseconds
 */
export function ScrollAnimation({ children, className = "", delay = 0 }: ScrollAnimationProps) {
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
