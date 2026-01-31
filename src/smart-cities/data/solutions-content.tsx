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
    FaLandmark,
    FaBuilding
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
    technicalCapabilities?: { // Used by DaaS, Dashboards
        title: string
        image?: string
        groups: { title: string, items: string[] }[]
    }
    applications?: { // List
        title: string
        image?: string
        description?: string
        closing?: string
        items: {
            title: string,
            icon?: ReactNode,
            items: string[]
        }[]
    }
    technicalAdvantages?: TableSection // Added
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
            image: '/images/smartcities/solutions/image15.png'
        },
        intro: {
            title: 'DaaS: National Workforce Data Infrastructure',
            description: `A unified data backbone powering labor intelligence, employability, and digital governance.\n\n### A Sovereign Data Layer for Workforce Systems\n\nRestartUs provides a Data-as-a-Service (DaaS) infrastructure that integrates workforce, education, employer, and economic datasets into one unified national data fabric.\n\nUnlike fragmented systems built around isolated databases, RestartUs delivers **continuous, validated, and interoperable labor data** supporting real-time intelligence for:`,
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
            image: '/images/smartcities/solutions/image3.png',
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
        mainFeatures: {
            title: 'Cross-Linked Strategic Data (USP)',
            description: 'Most platforms store data. **RestartUs correlates and activates it.**\n\nOur system continuously cross-links:\n\n* Profiles ↔ verified education + credentials\n* Employer demand ↔ sector growth projections\n* Regional needs ↔ service capacity\n* Skill gaps ↔ mapped training pathways\n* Social support ↔ employment outcomes\n\nThis generates **live labor intelligence**, not static reports.\n\n**Example:**\nIf demand increases for healthcare technicians in a region, the platform:\n1. Maps available local talent\n2. Identifies missing skills\n3. Routes users to targeted training providers\n4. Predicts placement success rates\n5. Alerts public agencies to workforce gaps\n\nThis shifts labor policy from **reactive** to **predictive** governance.',
            items: [] // Intentionally empty as content is better suited for description here or needs custom render
        },
        technicalCapabilities: {
            title: 'Technical Capabilities',
            image: '/images/smartcities/solutions/image5.jpg',
            groups: [
                {
                    title: 'Data Integration & Interoperability', items: [
                        'API connections to public systems, welfare, education, HR, payroll',
                        'Standardized schemas and structured data models',
                        'Public cloud, private cloud, or sovereign hosting options'
                    ]
                },
                {
                    title: 'Real-Time Data Processing', items: [
                        'Streaming data pipelines instead of periodic uploads',
                        'Continuous enrichment and validation layers',
                        'Fraud-resistant identity and credential verification'
                    ]
                },
                {
                    title: 'Sovereign Data Governance', items: [
                        'Localized hosting aligned to national compliance',
                        'Tier-based access controls for different agencies',
                        'Regulatory audit dashboards with full traceability'
                    ]
                }
            ]
        },
        applications: {
            title: 'Strategic National Applications',
            image: '/images/smartcities/solutions/image12.jpg',
            items: [
                {
                    title: 'Labor Market Governance',
                    icon: <FaLandmark className="text-red-600" />,
                    items: [
                        'Live dashboards for ministries and employment agencies',
                        'Unemployment and participation trends',
                        'Sector-level shortages',
                        'Job creation and demand signals'
                    ]
                },
                {
                    title: 'Workforce Planning for Economic Zones',
                    icon: <FaIndustry className="text-red-600" />,
                    items: [
                        'AI forecasting aligned to national priority sectors',
                        'Logistics and industrial corridors',
                        'Healthcare workforce pipelines',
                        'Tourism, agriculture, energy sectors',
                        'Public service talent demand'
                    ]
                },
                {
                    title: 'Education & Training Alignment',
                    icon: <FaBook className="text-red-600" />,
                    items: [
                        'Maps training supply to real labor demand',
                        'Routes citizens to programs linked to employment outcomes'
                    ]
                },
                {
                    title: 'Social and Public Service Integration',
                    icon: <FaHandshake className="text-red-600" />,
                    items: [
                        'Connects welfare benefits, subsidies, and mobility programs directly to work pathways'
                    ]
                }
            ]
        },
        policyOutcomes: {
            title: 'Policy-Level Impact',
            headers: ['Outcome', 'Measurable Result'],
            closing: 'DaaS is not a reporting tool—**it is a core component of modern digital government and enterprise infrastructure.**',
            rows: [
                ['Reduced skills mismatch', 'Training aligned to economic needs'],
                ['Higher labor mobility', 'Verified digital work records across regions'],
                ['Faster job placements', 'Autonomous matching replaces manual workflows'],
                ['Optimized public spending', 'Data-driven allocation of training funds'],
                ['Stronger economic resilience', 'Future-skills forecasting for national planning']
            ]
        }
    },

    'ai-workforce-intel-dashboards': {
        slug: 'ai-workforce-intel-dashboards',
        hero: {
            title: 'A New AI Analytics Layer for Workforce Systems',
            subtitle: 'AI Workforce Intel Dashboards — Real-Time Insights for Modern Labour Systems',
            image: '/images/smartcities/solutions/image6.jpg'
        },
        intro: {
            title: 'Dashboards & Intelligence',
            description: 'Real-time workforce analytics for digital governance, enterprise strategy, and economic planning.\n\n### A Strategic Intelligence Platform for Labor Systems\n\nRestartUs delivers centralized dashboards and analytics environments designed for **governments, regional authorities, and large enterprises operating in strategic economic sectors**.\n\nThe platform unifies fragmented workforce, education, and employer datasets into **real-time, decision-ready intelligence**, supporting:',
            bullets: [
                'labor market monitoring',
                'workforce program performance tracking',
                'predictive skills and economic planning',
                'regional, sector, and enterprise benchmarking'
            ],
            closing: 'This shifts workforce management—from both a **public policy** and **enterprise planning** perspective—from manual reporting cycles to **continuous, intelligence-led execution**.'
        },
        comparison: {
            title: 'Regional, Sector & Enterprise Benchmarking',
            description: 'A core capability is **real-time comparison** across cities, regions, sectors, and enterprise clusters—enabling both policymakers and industry leaders to identify strengths, risks, and growth opportunities.',
            headers: ['Comparison Dimension', 'Strategic Purpose'],
            closing: 'These insights support **national workforce strategies, enterprise expansion planning, and evidence-based investment decisions**.',
            rows: [
                ['Employment rates', 'Identify high-performance regions'],
                ['Sector demand trends', 'Guide enterprise investment and public incentives'],
                ['Skills gaps & training outcomes', 'Align education with industry requirements'],
                ['Workforce mobility', 'Track regional and sectoral labor flows'],
                ['Productivity indicators', 'Assess economic output and capacity']
            ]
        },
        mainFeatures: {
            title: 'Core Intelligence Capabilities',
            image: '/images/smartcities/solutions/image7.jpg',
            description: '',
            items: [
                { id: 1, title: 'Live Workforce Metrics', description: 'Employment/unemployment shifts, sector-specific demand signals, vacancy trends, salary movement, turnover rates.', icon: <FaChartLine className="text-red-600" /> },
                { id: 2, title: 'Predictive Economic & Workforce Modeling', description: 'Labor supply and demand forecasting, automation and technology impact modeling, demographic and population flow analysis, risk/resilience scenarios.', icon: <FaLightbulb className="text-red-600" /> },
                { id: 3, title: 'Program, Policy & Enterprise Initiative Monitoring', description: 'Outcomes of public employment programs, enterprise-led reskilling and talent pipelines, cost-to-impact and ROI evaluation, participation analysis by region/sector.', icon: <FaChartPie className="text-red-600" /> },
                { id: 4, title: 'Real-Time Alerts & Decision Support', description: 'Automated alerts notify public authorities and enterprise stakeholders when workforce conditions change, enabling rapid, coordinated response.', icon: <FaBell className="text-red-600" /> }
            ]
        },
        technicalCapabilities: { // Using this slot for Data Sources
            title: 'Data Sources Powering the Dashboards',
            image: '/images/smartcities/solutions/image4.jpg',
            groups: [
                {
                    title: 'The platform ingests and correlates multi-source data from across the workforce ecosystem:', items: [
                        'Verified digital workforce identities and employment records',
                        'Employer-submitted demand and hiring signals',
                        'Government administrative and labor databases',
                        'Education, certification, and training systems',
                        'Enterprise HR and workforce planning systems',
                        'Public incentives, benefits, and service utilization'
                    ]
                },
                {
                    title: 'Validation', items: [
                        'All data is **validated, cross-linked, and normalized** into a single analytical fabric, ensuring consistency across public and enterprise decision-making.'
                    ]
                }
            ]
        },
        applications: {
            title: 'Smart Cities, Public Services & Enterprise Integration',
            image: '/images/smartcities/solutions/image14.jpg',
            description: 'The dashboard layer aligns with **smart city infrastructure** and **enterprise workforce systems**, acting as a shared intelligence layer across public and private stakeholders:',
            closing: 'Rather than functioning as a passive reporting tool, the dashboards serve as an **active operating system**:\n\n* **Public Systems:** Employment becomes a **measurable, real-time economic signal** within smart cities and strategic industries.\n* **Enterprise Systems:** Employers gain **direct visibility** into regional talent pools and skill shifts, allowing them to align hiring with business expansion.',
            items: [
                {
                    title: 'Public Systems',
                    icon: <FaCity className="text-red-600" />,
                    items: [
                        'Employment and labor bureaus',
                        'Social assistance and mobility services',
                        'Education and training networks',
                        'Regional and national development authorities'
                    ]
                },
                {
                    title: 'Enterprise & Strategic Industry Systems',
                    icon: <FaBuilding className="text-red-600" />,
                    items: [
                        'Large employers and industry groups',
                        'Industrial zones and special economic zones',
                        'Infrastructure, energy, logistics, and manufacturing operators',
                        'Public–private workforce partnerships'
                    ]
                }
            ]
        },
        policyOutcomes: {
            title: 'Strategic Impact Across Public & Enterprise Domains',
            headers: ['Impact Area', 'Result'],
            closing: 'The platform operates as a **shared intelligence layer** for national workforce strategy and enterprise-scale labor planning.',
            rows: [
                ['Transparency & accountability', 'Evidence-based policy and enterprise workforce decisions'],
                ['Efficient resource allocation', 'Investment directed to high-impact regions and sectors'],
                ['Workforce resilience', 'Early identification of labor risks and shortages'],
                ['Economic competitiveness', 'Talent aligned with strategic industries'],
                ['Public–private coordination', 'Shared intelligence for joint workforce initiatives']
            ]
        },
        technicalAdvantages: {
            title: 'Technical Advantages',
            headers: ['Feature', 'Strategic Value'],
            closing: 'Built for **interoperability**, **scale**, and **long-term digital governance and enterprise transformation**.\n\nRestartUs Dashboards & Intelligence is not only a policy tool—it is a **national and enterprise workforce intelligence infrastructure**, enabling governments and strategic industries to plan, adapt, and grow together.',
            rows: [
                ['Real-time data streaming', 'Eliminates reporting delays'],
                ['API-based system integration', 'Connects with government and enterprise platforms'],
                ['Role-based access control', 'Secure, compliant, multi-stakeholder use'],
                ['Cloud, sovereign cloud, or on-prem deployment', 'Supports national and corporate data sovereignty']
            ]
        }
    },

    'jobmod-citizen-app': {
        slug: 'jobmod-citizen-app',
        hero: {
            title: 'A New Mobile Access Layer for Workforce Inclusion',
            subtitle: 'JobMod Citizen App (JM1) — Connecting Citizens to Jobs, Skills, and Support',
            image: '/images/smartcities/solutions/image13.jpg'
        },
        intro: {
            title: 'JobMod (JM1)',
            description: '### **The Citizen-Centric Workforce Platform Powered by Autonomous AI**\n\n**A national mobile gateway for employment, skills, and labor mobility—delivered as public digital infrastructure.**\n\nJobMod is the evolution of RestartUs: an **all-in-one, AI-native workforce platform** designed for governments and public institutions. It places advanced workforce intelligence directly in the hands of citizens—without competing with private job boards, and without requiring digital or technical skills.\n\n### A Public Digital Service for Workforce Participation\n\nRestartUs delivers JobMod (JM1) as a **government-deployable mobile platform** for national employment agencies, ministries of labor, and public service institutions.\n\nThe platform functions as a **single citizen-facing workforce interface**, enabling individuals to:',
            bullets: [
                'access employment pathways',
                'receive AI-guided job and skills recommendations',
                'manage verified employment records and credentials',
                'engage with public employment programs and benefits'
            ],
            closing: 'Unlike consumer job apps, JobMod is engineered for **population-scale adoption**, supporting low-skilled, blue-collar, and white-collar workers alike—ensuring inclusion without requiring prompts, technical knowledge, or digital expertise.\n\nThis is not a job board.\nIt is a **citizen workforce operating system**.'
        },
        mainFeatures: {
            title: 'Why a Mobile Workforce Platform Matters',
            image: '/images/smartcities/solutions/image1.jpg',
            description: 'Traditional public employment systems depend on:\n* fragmented portals and disconnected services\n* manual reporting and compliance processes\n* paper-based or semi-digital verification\n* low-engagement, high-friction user journeys\n\nJobMod transforms these limitations into **end-to-end digital workforce workflows**, delivered through a single mobile experience.\n\n### The result\n\n* higher citizen participation\n* reduced administrative burden\n* faster employment activation\n* increased workforce mobility\n\n**Outcome:** broader labor market inclusion and measurable gains in workforce engagement.',
            items: []
        }
    }
}

export function getSolutionContent(slug: string, locale: string) {
    return SOLUTIONS_DATA[slug] || null
}
