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
import { SolutionProvisioning } from './sections/SolutionProvisioning'
// JobMod-specific components
import { JobModIntro } from './sections/JobModIntro'
import { JobModAICore } from './sections/JobModAICore'
import { JobModDesign } from './sections/JobModDesign'
import { JobModCapabilities } from './sections/JobModCapabilities'
import { JobModScale } from './sections/JobModScale'
import { JobModFuture } from './sections/JobModFuture'

interface SolutionPageLayoutProps {
    content: SolutionContent
}

/**
 * SolutionPageLayout orchestrates all solution page sections.
 * This component is responsible for the overall page structure and
 * rendering each section in the correct order.
 * 
 * For JobMod (jobmod-citizen-app), it renders custom sections.
 * For other solutions, it uses the standard section components.
 */
export function SolutionPageLayout({ content }: SolutionPageLayoutProps) {
    const isJobMod = content.slug === 'jobmod-citizen-app'

    return (
        <div className={`w-full bg-white animate-fade-in pb-0 flex flex-col min-h-screen ${!isJobMod ? 'gap-y-8' : ''}`}>
            {/* Hero Section */}
            <SolutionHero hero={content.hero} />

            {/* Conditional rendering based on solution type */}
            {isJobMod ? (
                <>
                    {/* JobMod Custom Sections */}
                    {content.jobModIntro && (
                        <JobModIntro paragraphs={content.jobModIntro.paragraphs} />
                    )}

                    {content.jobModAICore && (
                        <JobModAICore
                            title={content.jobModAICore.title}
                            description={content.jobModAICore.description}
                            capabilities={content.jobModAICore.capabilities}
                            closing={content.jobModAICore.closing}
                        />
                    )}

                    {content.jobModDesign && (
                        <JobModDesign
                            title={content.jobModDesign.title}
                            description={content.jobModDesign.description}
                            worksWith={content.jobModDesign.worksWith}
                            accessibility={content.jobModDesign.accessibility}
                            closing={content.jobModDesign.closing}
                        />
                    )}

                    {content.jobModCapabilities && (
                        <JobModCapabilities
                            title={content.jobModCapabilities.title}
                            subtitle={content.jobModCapabilities.subtitle}
                            items={content.jobModCapabilities.items}
                            closing={content.jobModCapabilities.closing}
                        />
                    )}

                    {content.jobModScale && (
                        <JobModScale
                            title={content.jobModScale.title}
                            description={content.jobModScale.description}
                            features={content.jobModScale.features}
                            deployments={content.jobModScale.deployments}
                            closing={content.jobModScale.closing}
                        />
                    )}

                    {/* Impact Table (reuse standard component) */}
                    {content.policyOutcomes && (
                        <SolutionOutcomes policyOutcomes={content.policyOutcomes} />
                    )}

                    {content.jobModFuture && (
                        <JobModFuture
                            title={content.jobModFuture.title}
                            description={content.jobModFuture.description}
                            taglines={content.jobModFuture.taglines}
                        />
                    )}
                </>
            ) : (
                <>
                    {/* Standard Solution Sections */}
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

                    {/* Provisioning Section (Optional - Final dark section) */}
                    {content.provisioning && (
                        <SolutionProvisioning provisioning={content.provisioning} />
                    )}
                </>
            )}

            <Footer />
        </div>
    )
}
