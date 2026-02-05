'use client'

import React from 'react'
import { Footer } from '@/shared/components/footer'
import { SolutionContent } from '../../data/solutions-content'
import { SolutionHero } from './sections/SolutionHero'
import { SolutionIntro } from './sections/SolutionIntro'
import { SolutionComparison } from './sections/SolutionComparison'
import { SolutionApplications } from './sections/SolutionApplications'
import { SolutionMainFeatures } from './sections/SolutionMainFeatures'
import { SolutionTechnicalCapabilities } from './sections/SolutionTechnicalCapabilities'
import { SolutionOutcomes } from './sections/SolutionOutcomes'
import { SolutionTechnicalAdvantages } from './sections/SolutionTechnicalAdvantages'

interface SolutionPageLayoutProps {
    content: SolutionContent
}

/**
 * SolutionPageLayout orchestrates all solution page sections.
 * This component is responsible for the overall page structure and
 * rendering each section in the correct order.
 */
export function SolutionPageLayout({ content }: SolutionPageLayoutProps) {
    return (
        <div className="w-full bg-white animate-fade-in pb-0 flex flex-col min-h-screen">
            {/* Hero Section */}
            <SolutionHero hero={content.hero} />

            {/* Intro Section */}
            <SolutionIntro intro={content.intro} />

            {/* Comparison Section (Optional) */}
            {content.comparison && (
                <SolutionComparison comparison={content.comparison} />
            )}

            {/* Applications Section (Optional) */}
            {content.applications && (
                <SolutionApplications applications={content.applications} />
            )}

            {/* Main Features Section (Optional) */}
            {content.mainFeatures && (
                <SolutionMainFeatures mainFeatures={content.mainFeatures} />
            )}

            {/* Technical Capabilities Section (Optional - DaaS specific) */}
            {content.technicalCapabilities && (
                <SolutionTechnicalCapabilities technicalCapabilities={content.technicalCapabilities} />
            )}

            {/* Policy Outcomes Section (Optional) */}
            {content.policyOutcomes && (
                <SolutionOutcomes policyOutcomes={content.policyOutcomes} />
            )}

            {/* Technical Advantages Section (Optional) */}
            {content.technicalAdvantages && (
                <SolutionTechnicalAdvantages technicalAdvantages={content.technicalAdvantages} />
            )}

            <Footer />
        </div>
    )
}
