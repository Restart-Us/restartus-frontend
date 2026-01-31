import { ReactNode } from 'react'
import {
    FaGraduationCap,
    FaChartPie,
    FaShieldAlt,
    FaDatabase,
    FaIdCard,
    FaChartLine,
    FaCity,
    FaHandshake,
    FaLightbulb,
    FaBell,
    FaMobileAlt,
    FaUsers,
    FaBolt,
    FaBullseye,
    FaMapMarkerAlt,
    FaUniversity,
    FaIndustry,
    FaBook,
    FaGlobe,
    FaLandmark
} from 'react-icons/fa'
import {
    Fa1,
    Fa2,
    Fa3,
    Fa4,
    Fa5
} from 'react-icons/fa6'

export interface Section {
    title: string
    image?: string
    description?: string // Top description (before content)
    closing?: string // Bottom description (after content, supports bold)
}

export interface TableSection extends Section {
    headers: string[]
    rows: string[][] // Generic rows
}

export interface FeatureSection extends Section {
    items: {
        id?: number
        title: string
        description: string
        icon?: ReactNode
    }[]
}

export interface SolutionContent {
    slug: string
    hero: {
        title: string
        subtitle: string
        image: string
    }
    intro: {
        title: string
        description: string
        bullets?: string[]
        closing?: string
    }
    comparison?: TableSection
    mainFeatures?: FeatureSection
    technicalCapabilities?: { // Used by DaaS
        title: string
        image?: string
        groups: { title: string, items: string[] }[]
    }
    applications?: { // List
        title: string
        image?: string
        items: {
            title: string,
            icon?: ReactNode,
            items: string[]
        }[]
    }
    policyOutcomes?: TableSection | { title: string, closing?: string, content?: string } // Union for JobMod
}

const SOLUTIONS_DATA: Record<string, SolutionContent> = {
    'ai-as-a-service': {
        slug: 'ai-as-a-service',
        hero: {
            title: 'A New Class of AI-as-a-Service for Workforce Systems',
            subtitle: 'Autonomous Workforce Intelligence — The AI Core of Next-Generation Labour Systems',
            image: '/images/smartcities/solutions/image9.jpg'
        },
        intro: {
            title: 'The AI Infrastructure Advancing the Modernisation of National Workforce Systems Through Unified Data, Analytics, and Automation',
            description: `RestartUs delivers AIaaS — Autonomous Workforce Intelligence as a Service — a full-stack AI infrastructure that governments and public institutions can deploy as a core national system.\n\nThis is not a job platform. It is AI delivered as sovereign workforce infrastructure, providing:`,
            bullets: [
                'real-time labor analytics',
                'multi-layer skills and talent mapping',
                'AI-driven employability engines',
                'predictive modeling and scenario simulation',
                'automated labor market orchestration'
            ],
            closing: `Rather than simply processing job data, RestartUs AIaaS actively manages labor supply, demand, mobility, and skills development across government, industry, and education.\n\n**AIaaS turns workforce governance into an intelligent, self-optimizing system.**`
        },
        comparison: {
            title: 'Why AIaaS Matters for Workforce Transformation',
            description: 'Legacy workforce systems are built around fragmented tools: disconnected databases, static listings, slow reporting, manual matching workflows.\n\nRestartUs replaces this with **continuous, autonomous AI intelligence.**',
            headers: ['Capability', 'Legacy Systems', 'RestartUs AIaaS'],
            closing: '**AIaaS elevates workforce management from tracking labor markets → to orchestrating labor systems.**',
            rows: [
                ['Labor data', 'Historical snapshots', 'Real-time + predictive'],
                ['Talent matching', 'Manual decisions', 'Autonomous + continuous'],
                ['Workforce planning', 'Reactive', 'Proactive simulations'],
                ['Skills mapping', 'Generic', 'Dynamic + individualized'],
                ['Policy modeling', 'Offline research', 'Live scenario simulation']
            ]
        },
        mainFeatures: {
            title: 'Core Autonomous Intelligence Engines (AIaaS Architecture)',
            image: '/images/smartcities/solutions/image11.png',
            description: 'AIaaS is built on continuously operating AI engines, each designed to automate, optimize, and interconnect national labor systems.',
            items: [
                {
                    id: 1,
                    title: 'AI Labor Market Orchestration Engine',
                    description: 'Automatically matches skills, jobs, and regional needs in real time, optimizing labor flows at scale.',
                    icon: <Fa1 className="text-red-600" />
                },
                {
                    id: 2,
                    title: 'Skill Pathway Intelligence Engine',
                    description: 'Identifies skill gaps, predicts career transitions, and auto-routes individuals into training and progression pathways.',
                    icon: <Fa2 className="text-red-600" />
                },
                {
                    id: 3,
                    title: 'Predictive Workforce Simulation Engine',
                    description: 'Simulates talent shortages, migration patterns, automation impacts, training ROI, and sector-level economic alignment. Used for national workforce planning and policy optimization.',
                    icon: <Fa3 className="text-red-600" />
                },
                {
                    id: 4,
                    title: 'Credential & Compliance Engine',
                    description: 'Verifies identity, qualifications, employment history, and regulatory status through a secure, trusted digital ledger.',
                    icon: <Fa4 className="text-red-600" />
                },
                {
                    id: 5,
                    title: 'Workforce Data Infrastructure Layer (DaaS)',
                    description: 'A unified labor data fabric integrating government systems, employer datasets, education networks, and national ID systems. AIaaS operates on top of this structured, sovereign data layer.',
                    icon: <Fa5 className="text-red-600" />
                }
            ]
        },
        applications: {
            title: 'Real-World Applications of AIaaS (Outcome-Driven)',
            image: '/images/smartcities/solutions/image10.jpg',
            items: [
                {
                    title: 'Government Workforce Agencies',
                    icon: <FaMapMarkerAlt className="text-red-600" />,
                    items: ['Autonomous job matching', 'Real-time market intelligence', 'Automated program placement', 'Reduced administrative overhead']
                },
                {
                    title: 'Public Policy & Social Programs',
                    icon: <FaLandmark className="text-red-600" />,
                    items: ['Data-driven reskilling programs', 'Workforce mobility forecasting', 'National productivity dashboards']
                },
                {
                    title: 'Industrial & Economic Zones',
                    icon: <FaIndustry className="text-red-600" />,
                    items: ['AI-built talent pipelines', 'Sector workforce forecasting', 'Labor capacity modeling']
                },
                {
                    title: 'Education & Upskilling Systems',
                    icon: <FaBook className="text-red-600" />,
                    items: ['AI-mapped curriculum alignment', 'Verification of credentials', 'Feedback loops on training effectiveness']
                },
                {
                    title: 'Cross-Regional & Cross-Border Mobility',
                    icon: <FaGlobe className="text-red-600" />,
                    items: ['Portable verified labor identities', 'Regulatory alignment', 'Secure institutional data exchange']
                }
            ]
        },
        policyOutcomes: {
            title: 'Policy-Level Outcomes Powered by AIaaS',
            headers: ['Impact Area', 'Result'],
            closing: 'AIaaS transforms RestartUs from a digital tool into **critical national workforce infrastructure.**',
            rows: [
                ['Employment Efficiency', 'Higher placement rates, reduced friction'],
                ['Economic Planning', 'Workforce aligned with national priorities'],
                ['Social Outcomes', 'Lower unemployment, fewer skill mismatches'],
                ['Data Sovereignty', 'National ownership of workforce data'],
                ['Digital Government', 'Lower administrative cost + automation']
            ]
        }
    },

    'data-as-a-service': {
        slug: 'data-as-a-service',
        hero: {
            title: 'A New Data Infrastructure Layer for Workforce Systems',
            subtitle: 'Unified Workforce Data — The Foundation of Modern Labour Systems',
            image: '/images/smartcities/solutions/image4.jpg'
        },
        intro: {
            title: 'DaaS: National Workforce Data Infrastructure',
            description: `A unified data backbone powering labor intelligence, employability, and digital governance.\n\nRestartUs provides a Data-as-a-Service (DaaS) infrastructure that integrates workforce, education, employer, and economic datasets into one unified national data fabric.`,
            bullets: [
                'Citizens and jobseekers',
                'Government workforce agencies',
                'National education and training systems',
                'Employers and industry clusters',
                'Public service networks (social, housing, migration, mobility)'
            ],
            closing: 'The platform functions as a **central data engine** that powers AI-driven decision-making and workforce optimization across institutions and regions.'
        },
        comparison: {
            title: 'Core Data Architecture',
            image: '/images/smartcities/solutions/image5.jpg',
            description: 'RestartUs structures national workforce data across **five interconnected layers**, ensuring precision, traceability, and policy value.',
            closing: 'This layered architecture supports **data sovereignty, transparency, and auditability**—required for national systems.',
            headers: ['Data Layer', 'Description', 'Policy & Industry Impact'],
            rows: [
                ['Identity & Profiles', 'Users, credentials, background, verification', 'Trust, authentication, fraud prevention'],
                ['Skills & Education', 'Courses, certifications, pathways, learning outcomes', 'Training aligned to labor demand'],
                ['Employment & Labor Demand', 'Job listings, employer needs, sector demand trends', 'Workforce planning & economic clusters'],
                ['Mobility & Transitions', 'Job changes, migration flows, cross-regional pathways', 'Talent movement & resource allocation'],
                ['Performance & Outcomes', 'Success rates, reskilling ROI, productivity metrics', 'Evidence-based social and labor policy']
            ]
        },
        technicalCapabilities: {
            title: 'Technical Capabilities',
            image: '/images/smartcities/solutions/image6.jpg',
            groups: [
                { title: 'Data Integration & Interoperability', items: ['API connections to public systems', 'Standardized schemas'] },
                { title: 'Real-Time Data Processing', items: ['Streaming pipelines'] },
                { title: 'Sovereign Data Governance', items: ['Localized hosting', 'Tier-based access'] }
            ]
        },
        mainFeatures: {
            title: 'Cross-Linked Strategic Data (USP)',
            description: 'Most platforms store data. **RestartUs correlates and activates it.**',
            items: [
                { id: 1, title: 'Profiles ↔ verified education + credentials', description: 'Generating live labor intelligence', icon: <FaIdCard className="text-red-600" /> },
                { id: 2, title: 'Employer demand ↔ sector growth projections', description: 'Generating live labor intelligence', icon: <FaChartLine className="text-red-600" /> },
                { id: 3, title: 'Regional needs ↔ service capacity', description: 'Generating live labor intelligence', icon: <FaCity className="text-red-600" /> },
                { id: 4, title: 'Skill gaps ↔ mapped training pathways', description: 'Generating live labor intelligence', icon: <FaGraduationCap className="text-red-600" /> },
                { id: 5, title: 'Social support ↔ employment outcomes', description: 'Generating live labor intelligence', icon: <FaHandshake className="text-red-600" /> }
            ]
        },
        policyOutcomes: {
            title: 'Policy-Level Impact',
            image: '/images/smartcities/solutions/image7.jpg',
            headers: ['Outcome', 'Measurable Result'],
            closing: 'DaaS is not a reporting tool—**it is a core component of modern digital government and enterprise infrastructure.**',
            rows: [
                ['Reduced skills mismatch', 'Training aligned to economic needs'],
                ['Higher labor mobility', 'Verified digital work records across regions']
            ]
        }
    },

    'ai-workforce-intel-dashboards': {
        slug: 'ai-workforce-intel-dashboards',
        hero: {
            title: 'A New AI Analytics Layer for Workforce Systems',
            subtitle: 'Real-Time Insights for Modern Labour Systems',
            image: '/images/smartcities/solutions/image8.png'
        },
        intro: {
            title: 'Dashboards & Intelligence',
            description: 'Real-time workforce analytics for digital governance, enterprise strategy, and economic planning.',
        },
        comparison: {
            title: 'Regional, Sector & Enterprise Benchmarking',
            headers: ['Comparison Dimension', 'Strategic Purpose'],
            rows: [
                ['Employment rates', 'Identify high-performance regions'],
                ['Sector demand trends', 'Guide enterprise investment']
            ]
        },
        mainFeatures: {
            title: 'Core Intelligence Capabilities',
            items: [
                { id: 1, title: 'Live Workforce Metrics', description: 'Employment/unemployment shifts, sector demand signals, vacancy trends.', icon: <FaChartLine className="text-red-600" /> },
                { id: 2, title: 'Predictive Economic Modeling', description: 'Labor supply forecasts, automation impact, demographic analysis.', icon: <FaLightbulb className="text-red-600" /> },
                { id: 3, title: 'Program & Policy Monitoring', description: 'Outcomes of public programs, ROI evaluation, participation analysis.', icon: <FaChartPie className="text-red-600" /> },
                { id: 4, title: 'Real-Time Alerts', description: 'Automated alerts notify stakeholders when workforce conditions change.', icon: <FaBell className="text-red-600" /> }
            ]
        }
    },

    'jobmod-citizen-app': {
        slug: 'jobmod-citizen-app',
        hero: {
            title: 'A New Mobile Access Layer for Workforce Inclusion',
            subtitle: 'Connecting Citizens to Jobs, Skills, and Support',
            image: '/images/smartcities/solutions/image12.jpg'
        },
        intro: {
            title: 'JobMod (JM1): The Citizen-Centric Workforce Platform',
            description: 'A national mobile gateway.',
            closing: 'Outcome: broader labor market inclusion and measurable gains in workforce engagement.'
        },
        mainFeatures: {
            title: 'Why a Mobile Workforce Platform Matters',
            items: [
                { id: 1, title: 'Unified App', description: 'Replaces fragmented portals with a single citizen interface.', icon: <FaMobileAlt className="text-red-600" /> },
                { id: 2, title: 'Inclusive Design', description: 'No digital skills required; engineered for population-scale adoption.', icon: <FaUsers className="text-red-600" /> },
                { id: 3, title: 'Digital Workflows', description: 'End-to-end digital verification and compliance.', icon: <FaBolt className="text-red-600" /> },
                { id: 4, title: 'Higher Engagement', description: 'Increases citizen participation and speeds up employment activation.', icon: <FaBullseye className="text-red-600" /> }
            ]
        },
        policyOutcomes: {
            title: 'Why a Mobile Workforce Platform Matters',
            content: 'Higher citizen participation, reduced admin burden, faster employment activation.'
        }
    }
}

export function getSolutionContent(slug: string, locale: string) {
    return SOLUTIONS_DATA[slug] || null
}
