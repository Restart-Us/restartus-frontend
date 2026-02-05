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
            image?: string
            description?: string // Intro text
            items: string[] // Primary list (e.g. Core Functions)
            secondaryList?: {
                title: string
                items: string[]
            }
            table?: TableSection
            closing?: string
        }[]
    }
    technicalAdvantages?: TableSection // Added
    policyOutcomes?: TableSection | { title: string, closing?: string, content?: string } // Union for JobMod
}

const getAiaasContent = (t: any): SolutionContent => ({
    slug: 'ai-as-a-service',
    hero: {
        title: t('ai-as-a-service.hero.title'),
        subtitle: t('ai-as-a-service.hero.subtitle'),
        image: '/images/smartcities/solutions/image9.jpg'
    },
    intro: {
        title: t('ai-as-a-service.intro.title'),
        description: t('ai-as-a-service.intro.description'),
        bullets: [
            t('ai-as-a-service.intro.bullets.0'),
            t('ai-as-a-service.intro.bullets.1'),
            t('ai-as-a-service.intro.bullets.2'),
            t('ai-as-a-service.intro.bullets.3'),
            t('ai-as-a-service.intro.bullets.4')
        ],
        closing: t('ai-as-a-service.intro.closing')
    },
    comparison: {
        title: t('ai-as-a-service.comparison.title'),
        description: t('ai-as-a-service.comparison.description'),
        headers: [
            t('ai-as-a-service.comparison.headers.0'),
            t('ai-as-a-service.comparison.headers.1'),
            t('ai-as-a-service.comparison.headers.2')
        ],
        closing: t('ai-as-a-service.comparison.closing'),
        rows: [
            [t('ai-as-a-service.comparison.rows.0.0'), t('ai-as-a-service.comparison.rows.0.1'), t('ai-as-a-service.comparison.rows.0.2')],
            [t('ai-as-a-service.comparison.rows.1.0'), t('ai-as-a-service.comparison.rows.1.1'), t('ai-as-a-service.comparison.rows.1.2')],
            [t('ai-as-a-service.comparison.rows.2.0'), t('ai-as-a-service.comparison.rows.2.1'), t('ai-as-a-service.comparison.rows.2.2')],
            [t('ai-as-a-service.comparison.rows.3.0'), t('ai-as-a-service.comparison.rows.3.1'), t('ai-as-a-service.comparison.rows.3.2')],
            [t('ai-as-a-service.comparison.rows.4.0'), t('ai-as-a-service.comparison.rows.4.1'), t('ai-as-a-service.comparison.rows.4.2')]
        ]
    },
    mainFeatures: {
        title: t('ai-as-a-service.mainFeatures.title'),
        image: '/images/smartcities/solutions/image11.png',
        description: t('ai-as-a-service.mainFeatures.description'),
        items: [
            {
                id: 1,
                title: t('ai-as-a-service.mainFeatures.items.0.title'),
                description: t('ai-as-a-service.mainFeatures.items.0.description'),
                icon: <Fa1 className="text-red-600" />
            },
            {
                id: 2,
                title: t('ai-as-a-service.mainFeatures.items.1.title'),
                description: t('ai-as-a-service.mainFeatures.items.1.description'),
                icon: <Fa2 className="text-red-600" />
            },
            {
                id: 3,
                title: t('ai-as-a-service.mainFeatures.items.2.title'),
                description: t('ai-as-a-service.mainFeatures.items.2.description'),
                icon: <Fa3 className="text-red-600" />
            },
            {
                id: 4,
                title: t('ai-as-a-service.mainFeatures.items.3.title'),
                description: t('ai-as-a-service.mainFeatures.items.3.description'),
                icon: <Fa4 className="text-red-600" />
            },
            {
                id: 5,
                title: t('ai-as-a-service.mainFeatures.items.4.title'),
                description: t('ai-as-a-service.mainFeatures.items.4.description'),
                icon: <Fa5 className="text-red-600" />
            }
        ]
    },
    applications: {
        title: t('ai-as-a-service.applications.title'),
        image: '/images/smartcities/solutions/image10.jpg',
        items: [
            {
                title: t('ai-as-a-service.applications.items.0.title'),
                icon: <FaMapMarkerAlt className="text-red-600" />,
                items: [
                    t('ai-as-a-service.applications.items.0.items.0'),
                    t('ai-as-a-service.applications.items.0.items.1'),
                    t('ai-as-a-service.applications.items.0.items.2'),
                    t('ai-as-a-service.applications.items.0.items.3')
                ]
            },
            {
                title: t('ai-as-a-service.applications.items.1.title'),
                icon: <FaLandmark className="text-red-600" />,
                items: [
                    t('ai-as-a-service.applications.items.1.items.0'),
                    t('ai-as-a-service.applications.items.1.items.1'),
                    t('ai-as-a-service.applications.items.1.items.2')
                ]
            },
            {
                title: t('ai-as-a-service.applications.items.2.title'),
                icon: <FaIndustry className="text-red-600" />,
                items: [
                    t('ai-as-a-service.applications.items.2.items.0'),
                    t('ai-as-a-service.applications.items.2.items.1'),
                    t('ai-as-a-service.applications.items.2.items.2')
                ]
            },
            {
                title: t('ai-as-a-service.applications.items.3.title'),
                icon: <FaBook className="text-red-600" />,
                items: [
                    t('ai-as-a-service.applications.items.3.items.0'),
                    t('ai-as-a-service.applications.items.3.items.1'),
                    t('ai-as-a-service.applications.items.3.items.2')
                ]
            },
            {
                title: t('ai-as-a-service.applications.items.4.title'),
                icon: <FaGlobe className="text-red-600" />,
                items: [
                    t('ai-as-a-service.applications.items.4.items.0'),
                    t('ai-as-a-service.applications.items.4.items.1'),
                    t('ai-as-a-service.applications.items.4.items.2')
                ]
            }
        ]
    },
    policyOutcomes: {
        title: t('ai-as-a-service.policyOutcomes.title'),
        headers: [t('ai-as-a-service.policyOutcomes.headers.0'), t('ai-as-a-service.policyOutcomes.headers.1')],
        closing: t('ai-as-a-service.policyOutcomes.closing'),
        rows: [
            [t('ai-as-a-service.policyOutcomes.rows.0.0'), t('ai-as-a-service.policyOutcomes.rows.0.1')],
            [t('ai-as-a-service.policyOutcomes.rows.1.0'), t('ai-as-a-service.policyOutcomes.rows.1.1')],
            [t('ai-as-a-service.policyOutcomes.rows.2.0'), t('ai-as-a-service.policyOutcomes.rows.2.1')],
            [t('ai-as-a-service.policyOutcomes.rows.3.0'), t('ai-as-a-service.policyOutcomes.rows.3.1')],
            [t('ai-as-a-service.policyOutcomes.rows.4.0'), t('ai-as-a-service.policyOutcomes.rows.4.1')]
        ]
    }
})

const getDaasContent = (t: any): SolutionContent => ({
    slug: 'data-as-a-service',
    hero: {
        title: t('data-as-a-service.hero.title'),
        subtitle: t('data-as-a-service.hero.subtitle'),
        image: '/images/smartcities/solutions/image15.png'
    },
    intro: {
        title: t('data-as-a-service.intro.title'),
        description: t('data-as-a-service.intro.description'),
        bullets: [
            t('data-as-a-service.intro.bullets.0'),
            t('data-as-a-service.intro.bullets.1'),
            t('data-as-a-service.intro.bullets.2'),
            t('data-as-a-service.intro.bullets.3'),
            t('data-as-a-service.intro.bullets.4')
        ],
        closing: t('data-as-a-service.intro.closing')
    },
    comparison: {
        title: t('data-as-a-service.comparison.title'),
        image: '/images/smartcities/solutions/image3.png',
        description: t('data-as-a-service.comparison.description'),
        closing: t('data-as-a-service.comparison.closing'),
        headers: [
            t('data-as-a-service.comparison.headers.0'),
            t('data-as-a-service.comparison.headers.1'),
            t('data-as-a-service.comparison.headers.2')
        ],
        rows: [
            [t('data-as-a-service.comparison.rows.0.0'), t('data-as-a-service.comparison.rows.0.1'), t('data-as-a-service.comparison.rows.0.2')],
            [t('data-as-a-service.comparison.rows.1.0'), t('data-as-a-service.comparison.rows.1.1'), t('data-as-a-service.comparison.rows.1.2')],
            [t('data-as-a-service.comparison.rows.2.0'), t('data-as-a-service.comparison.rows.2.1'), t('data-as-a-service.comparison.rows.2.2')],
            [t('data-as-a-service.comparison.rows.3.0'), t('data-as-a-service.comparison.rows.3.1'), t('data-as-a-service.comparison.rows.3.2')],
            [t('data-as-a-service.comparison.rows.4.0'), t('data-as-a-service.comparison.rows.4.1'), t('data-as-a-service.comparison.rows.4.2')]
        ]
    },
    mainFeatures: {
        title: t('data-as-a-service.mainFeatures.title'),
        description: t('data-as-a-service.mainFeatures.description'),
        items: []
    },
    technicalCapabilities: {
        title: t('data-as-a-service.technicalCapabilities.title'),
        image: '/images/smartcities/solutions/image5.jpg',
        groups: [
            {
                title: t('data-as-a-service.technicalCapabilities.groups.0.title'),
                items: [
                    t('data-as-a-service.technicalCapabilities.groups.0.items.0'),
                    t('data-as-a-service.technicalCapabilities.groups.0.items.1'),
                    t('data-as-a-service.technicalCapabilities.groups.0.items.2')
                ]
            },
            {
                title: t('data-as-a-service.technicalCapabilities.groups.1.title'),
                items: [
                    t('data-as-a-service.technicalCapabilities.groups.1.items.0'),
                    t('data-as-a-service.technicalCapabilities.groups.1.items.1'),
                    t('data-as-a-service.technicalCapabilities.groups.1.items.2')
                ]
            },
            {
                title: t('data-as-a-service.technicalCapabilities.groups.2.title'),
                items: [
                    t('data-as-a-service.technicalCapabilities.groups.2.items.0'),
                    t('data-as-a-service.technicalCapabilities.groups.2.items.1'),
                    t('data-as-a-service.technicalCapabilities.groups.2.items.2')
                ]
            }
        ]
    },
    applications: {
        title: t('data-as-a-service.applications.title'),
        image: '/images/smartcities/solutions/image12.jpg',
        items: [
            {
                title: t('data-as-a-service.applications.items.0.title'),
                icon: <FaLandmark className="text-red-600" />,
                items: [
                    t('data-as-a-service.applications.items.0.items.0'),
                    t('data-as-a-service.applications.items.0.items.1'),
                    t('data-as-a-service.applications.items.0.items.2'),
                    t('data-as-a-service.applications.items.0.items.3')
                ]
            },
            {
                title: t('data-as-a-service.applications.items.1.title'),
                icon: <FaIndustry className="text-red-600" />,
                items: [
                    t('data-as-a-service.applications.items.1.items.0'),
                    t('data-as-a-service.applications.items.1.items.1'),
                    t('data-as-a-service.applications.items.1.items.2'),
                    t('data-as-a-service.applications.items.1.items.3'),
                    t('data-as-a-service.applications.items.1.items.4')
                ]
            },
            {
                title: t('data-as-a-service.applications.items.2.title'),
                icon: <FaBook className="text-red-600" />,
                items: [
                    t('data-as-a-service.applications.items.2.items.0'),
                    t('data-as-a-service.applications.items.2.items.1')
                ]
            },
            {
                title: t('data-as-a-service.applications.items.3.title'),
                icon: <FaHandshake className="text-red-600" />,
                items: [
                    t('data-as-a-service.applications.items.3.items.0')
                ]
            }
        ]
    },
    policyOutcomes: {
        title: t('data-as-a-service.policyOutcomes.title'),
        headers: [t('data-as-a-service.policyOutcomes.headers.0'), t('data-as-a-service.policyOutcomes.headers.1')],
        closing: t('data-as-a-service.policyOutcomes.closing'),
        rows: [
            [t('data-as-a-service.policyOutcomes.rows.0.0'), t('data-as-a-service.policyOutcomes.rows.0.1')],
            [t('data-as-a-service.policyOutcomes.rows.1.0'), t('data-as-a-service.policyOutcomes.rows.1.1')],
            [t('data-as-a-service.policyOutcomes.rows.2.0'), t('data-as-a-service.policyOutcomes.rows.2.1')],
            [t('data-as-a-service.policyOutcomes.rows.3.0'), t('data-as-a-service.policyOutcomes.rows.3.1')],
            [t('data-as-a-service.policyOutcomes.rows.4.0'), t('data-as-a-service.policyOutcomes.rows.4.1')]
        ]
    }
})

const getDashboardsContent = (t: any): SolutionContent => ({
    slug: 'ai-workforce-intel-dashboards',
    hero: {
        title: t('ai-workforce-intel-dashboards.hero.title'),
        subtitle: t('ai-workforce-intel-dashboards.hero.subtitle'),
        image: '/images/smartcities/solutions/image6.jpg'
    },
    intro: {
        title: t('ai-workforce-intel-dashboards.intro.title'),
        description: t('ai-workforce-intel-dashboards.intro.description'),
        bullets: [
            t('ai-workforce-intel-dashboards.intro.bullets.0'),
            t('ai-workforce-intel-dashboards.intro.bullets.1'),
            t('ai-workforce-intel-dashboards.intro.bullets.2'),
            t('ai-workforce-intel-dashboards.intro.bullets.3')
        ],
        closing: t('ai-workforce-intel-dashboards.intro.closing')
    },
    comparison: {
        title: t('ai-workforce-intel-dashboards.comparison.title'),
        description: t('ai-workforce-intel-dashboards.comparison.description'),
        headers: [t('ai-workforce-intel-dashboards.comparison.headers.0'), t('ai-workforce-intel-dashboards.comparison.headers.1')],
        closing: t('ai-workforce-intel-dashboards.comparison.closing'),
        rows: [
            [t('ai-workforce-intel-dashboards.comparison.rows.0.0'), t('ai-workforce-intel-dashboards.comparison.rows.0.1')],
            [t('ai-workforce-intel-dashboards.comparison.rows.1.0'), t('ai-workforce-intel-dashboards.comparison.rows.1.1')],
            [t('ai-workforce-intel-dashboards.comparison.rows.2.0'), t('ai-workforce-intel-dashboards.comparison.rows.2.1')],
            [t('ai-workforce-intel-dashboards.comparison.rows.3.0'), t('ai-workforce-intel-dashboards.comparison.rows.3.1')],
            [t('ai-workforce-intel-dashboards.comparison.rows.4.0'), t('ai-workforce-intel-dashboards.comparison.rows.4.1')]
        ]
    },
    mainFeatures: {
        title: t('ai-workforce-intel-dashboards.mainFeatures.title'),
        image: '/images/smartcities/solutions/image7.jpg',
        description: '', // Intentionally empty
        items: [
            { id: 1, title: t('ai-workforce-intel-dashboards.mainFeatures.items.0.title'), description: t('ai-workforce-intel-dashboards.mainFeatures.items.0.description'), icon: <FaChartLine className="text-red-600" /> },
            { id: 2, title: t('ai-workforce-intel-dashboards.mainFeatures.items.1.title'), description: t('ai-workforce-intel-dashboards.mainFeatures.items.1.description'), icon: <FaLightbulb className="text-red-600" /> },
            { id: 3, title: t('ai-workforce-intel-dashboards.mainFeatures.items.2.title'), description: t('ai-workforce-intel-dashboards.mainFeatures.items.2.description'), icon: <FaChartPie className="text-red-600" /> },
            { id: 4, title: t('ai-workforce-intel-dashboards.mainFeatures.items.3.title'), description: t('ai-workforce-intel-dashboards.mainFeatures.items.3.description'), icon: <FaBell className="text-red-600" /> }
        ]
    },
    technicalCapabilities: {
        title: t('ai-workforce-intel-dashboards.technicalCapabilities.title'),
        image: '/images/smartcities/solutions/image4.jpg',
        groups: [
            {
                title: t('ai-workforce-intel-dashboards.technicalCapabilities.groups.0.title'),
                items: [
                    t('ai-workforce-intel-dashboards.technicalCapabilities.groups.0.items.0'),
                    t('ai-workforce-intel-dashboards.technicalCapabilities.groups.0.items.1'),
                    t('ai-workforce-intel-dashboards.technicalCapabilities.groups.0.items.2'),
                    t('ai-workforce-intel-dashboards.technicalCapabilities.groups.0.items.3'),
                    t('ai-workforce-intel-dashboards.technicalCapabilities.groups.0.items.4'),
                    t('ai-workforce-intel-dashboards.technicalCapabilities.groups.0.items.5')
                ]
            },
            {
                title: t('ai-workforce-intel-dashboards.technicalCapabilities.groups.1.title'),
                items: [
                    t('ai-workforce-intel-dashboards.technicalCapabilities.groups.1.items.0')
                ]
            }
        ]
    },
    applications: {
        title: t('ai-workforce-intel-dashboards.applications.title'),
        image: '/images/smartcities/solutions/image14.jpg',
        description: t('ai-workforce-intel-dashboards.applications.description'),
        closing: t('ai-workforce-intel-dashboards.applications.closing'),
        items: [
            {
                title: t('ai-workforce-intel-dashboards.applications.items.0.title'),
                icon: <FaCity className="text-red-600" />,
                items: [
                    t('ai-workforce-intel-dashboards.applications.items.0.items.0'),
                    t('ai-workforce-intel-dashboards.applications.items.0.items.1'),
                    t('ai-workforce-intel-dashboards.applications.items.0.items.2'),
                    t('ai-workforce-intel-dashboards.applications.items.0.items.3')
                ]
            },
            {
                title: t('ai-workforce-intel-dashboards.applications.items.1.title'),
                icon: <FaBuilding className="text-red-600" />,
                items: [
                    t('ai-workforce-intel-dashboards.applications.items.1.items.0'),
                    t('ai-workforce-intel-dashboards.applications.items.1.items.1'),
                    t('ai-workforce-intel-dashboards.applications.items.1.items.2'),
                    t('ai-workforce-intel-dashboards.applications.items.1.items.3')
                ]
            }
        ]
    },
    policyOutcomes: {
        title: t('ai-workforce-intel-dashboards.policyOutcomes.title'),
        headers: [t('ai-workforce-intel-dashboards.policyOutcomes.headers.0'), t('ai-workforce-intel-dashboards.policyOutcomes.headers.1')],
        closing: t('ai-workforce-intel-dashboards.policyOutcomes.closing'),
        rows: [
            [t('ai-workforce-intel-dashboards.policyOutcomes.rows.0.0'), t('ai-workforce-intel-dashboards.policyOutcomes.rows.0.1')],
            [t('ai-workforce-intel-dashboards.policyOutcomes.rows.1.0'), t('ai-workforce-intel-dashboards.policyOutcomes.rows.1.1')],
            [t('ai-workforce-intel-dashboards.policyOutcomes.rows.2.0'), t('ai-workforce-intel-dashboards.policyOutcomes.rows.2.1')],
            [t('ai-workforce-intel-dashboards.policyOutcomes.rows.3.0'), t('ai-workforce-intel-dashboards.policyOutcomes.rows.3.1')],
            [t('ai-workforce-intel-dashboards.policyOutcomes.rows.4.0'), t('ai-workforce-intel-dashboards.policyOutcomes.rows.4.1')]
        ]
    },
    technicalAdvantages: {
        title: t('ai-workforce-intel-dashboards.technicalAdvantages.title'),
        headers: [t('ai-workforce-intel-dashboards.technicalAdvantages.headers.0'), t('ai-workforce-intel-dashboards.technicalAdvantages.headers.1')],
        closing: t('ai-workforce-intel-dashboards.technicalAdvantages.closing'),
        rows: [
            [t('ai-workforce-intel-dashboards.technicalAdvantages.rows.0.0'), t('ai-workforce-intel-dashboards.technicalAdvantages.rows.0.1')],
            [t('ai-workforce-intel-dashboards.technicalAdvantages.rows.1.0'), t('ai-workforce-intel-dashboards.technicalAdvantages.rows.1.1')],
            [t('ai-workforce-intel-dashboards.technicalAdvantages.rows.2.0'), t('ai-workforce-intel-dashboards.technicalAdvantages.rows.2.1')],
            [t('ai-workforce-intel-dashboards.technicalAdvantages.rows.3.0'), t('ai-workforce-intel-dashboards.technicalAdvantages.rows.3.1')]
        ]
    }
})

const getJobModContent = (t: any): SolutionContent => ({
    slug: 'jobmod-citizen-app',
    hero: {
        title: t('jobmod-citizen-app.hero.title'),
        subtitle: t('jobmod-citizen-app.hero.subtitle'),
        image: '/images/smartcities/solutions/image13.jpg'
    },
    intro: {
        title: t('jobmod-citizen-app.intro.title'),
        description: t('jobmod-citizen-app.intro.description'),
        bullets: [
            t('jobmod-citizen-app.intro.bullets.0'),
            t('jobmod-citizen-app.intro.bullets.1'),
            t('jobmod-citizen-app.intro.bullets.2'),
            t('jobmod-citizen-app.intro.bullets.3'),
            t('jobmod-citizen-app.intro.bullets.4')
        ],
        closing: t('jobmod-citizen-app.intro.closing')
    },
    technicalCapabilities: {
        title: t('jobmod-citizen-app.technicalCapabilities.title'),
        image: '/images/smartcities/solutions/image1.jpg',
        groups: [
            {
                title: t('jobmod-citizen-app.technicalCapabilities.groups.0.title'),
                items: [
                    t('jobmod-citizen-app.technicalCapabilities.groups.0.items.0'),
                    t('jobmod-citizen-app.technicalCapabilities.groups.0.items.1'),
                    t('jobmod-citizen-app.technicalCapabilities.groups.0.items.2')
                ]
            },
            {
                title: t('jobmod-citizen-app.technicalCapabilities.groups.1.title'),
                items: [
                    t('jobmod-citizen-app.technicalCapabilities.groups.1.items.0'),
                    t('jobmod-citizen-app.technicalCapabilities.groups.1.items.1'),
                    t('jobmod-citizen-app.technicalCapabilities.groups.1.items.2'),
                    t('jobmod-citizen-app.technicalCapabilities.groups.1.items.3'),
                    t('jobmod-citizen-app.technicalCapabilities.groups.1.items.4')
                ]
            }
        ]
    },
    applications: {
        title: t('jobmod-citizen-app.applications.title'),
        description: t('jobmod-citizen-app.applications.description'),
        items: [
            {
                title: t('jobmod-citizen-app.applications.items.0.title'),
                icon: <FaIdCard className="text-red-600" />,
                items: [t('jobmod-citizen-app.applications.items.0.description')]
            },
            {
                title: t('jobmod-citizen-app.applications.items.1.title'),
                icon: <FaBullseye className="text-red-600" />,
                items: [t('jobmod-citizen-app.applications.items.1.description')]
            },
            {
                title: t('jobmod-citizen-app.applications.items.2.title'),
                icon: <FaGraduationCap className="text-red-600" />,
                items: [t('jobmod-citizen-app.applications.items.2.description')]
            },
            {
                title: t('jobmod-citizen-app.applications.items.3.title'),
                icon: <FaHandshake className="text-red-600" />,
                items: [t('jobmod-citizen-app.applications.items.3.description')]
            },
            {
                title: t('jobmod-citizen-app.applications.items.4.title'),
                icon: <FaGlobe className="text-red-600" />,
                items: [t('jobmod-citizen-app.applications.items.4.description')]
            }
        ]
    },
    policyOutcomes: {
        title: t('jobmod-citizen-app.policyOutcomes.title'),
        headers: [t('jobmod-citizen-app.policyOutcomes.headers.0'), t('jobmod-citizen-app.policyOutcomes.headers.1')],
        rows: [
            [t('jobmod-citizen-app.policyOutcomes.rows.0.0'), t('jobmod-citizen-app.policyOutcomes.rows.0.1')],
            [t('jobmod-citizen-app.policyOutcomes.rows.1.0'), t('jobmod-citizen-app.policyOutcomes.rows.1.1')],
            [t('jobmod-citizen-app.policyOutcomes.rows.2.0'), t('jobmod-citizen-app.policyOutcomes.rows.2.1')],
            [t('jobmod-citizen-app.policyOutcomes.rows.3.0'), t('jobmod-citizen-app.policyOutcomes.rows.3.1')],
            [t('jobmod-citizen-app.policyOutcomes.rows.4.0'), t('jobmod-citizen-app.policyOutcomes.rows.4.1')],
            [t('jobmod-citizen-app.policyOutcomes.rows.5.0'), t('jobmod-citizen-app.policyOutcomes.rows.5.1')]
        ]
    }
})

const getSmartInfrastructureContent = (t: any): SolutionContent => ({
    slug: 'smart-workforce-infrastructure',
    hero: {
        title: t('smart-workforce-infrastructure.hero.title'),
        subtitle: t('smart-workforce-infrastructure.hero.subtitle'),
        image: '/images/smartcities/solutions/terminal.jpg'
    },
    intro: {
        title: t('smart-workforce-infrastructure.intro.title'),
        description: t('smart-workforce-infrastructure.intro.description'),
        bullets: [
            t('smart-workforce-infrastructure.intro.bullets.0'),
            t('smart-workforce-infrastructure.intro.bullets.1'),
            t('smart-workforce-infrastructure.intro.bullets.2')
        ],
        closing: t('smart-workforce-infrastructure.intro.closing')
    },
    comparison: {
        title: t('smart-workforce-infrastructure.comparison.title'),
        description: t('smart-workforce-infrastructure.comparison.description'),
        headers: [
            t('smart-workforce-infrastructure.comparison.headers.0'),
            t('smart-workforce-infrastructure.comparison.headers.1'),
            t('smart-workforce-infrastructure.comparison.headers.2')
        ],
        rows: [
            [t('smart-workforce-infrastructure.comparison.rows.0.0'), t('smart-workforce-infrastructure.comparison.rows.0.1'), t('smart-workforce-infrastructure.comparison.rows.0.2')],
            [t('smart-workforce-infrastructure.comparison.rows.1.0'), t('smart-workforce-infrastructure.comparison.rows.1.1'), t('smart-workforce-infrastructure.comparison.rows.1.2')]
        ]
    },
    applications: {
        title: t('smart-workforce-infrastructure.applications.title'),
        items: [
            {
                title: t('smart-workforce-infrastructure.applications.items.0.title'),
                description: t('smart-workforce-infrastructure.applications.items.0.description'),
                icon: <FaMobileAlt className="text-red-600" />,
                image: '/images/smartcities/solutions/people-conected.jpg',
                items: [
                    t('smart-workforce-infrastructure.applications.items.0.items.0'),
                    t('smart-workforce-infrastructure.applications.items.0.items.1'),
                    t('smart-workforce-infrastructure.applications.items.0.items.2'),
                    t('smart-workforce-infrastructure.applications.items.0.items.3'),
                    t('smart-workforce-infrastructure.applications.items.0.items.4'),
                    t('smart-workforce-infrastructure.applications.items.0.items.5'),
                    t('smart-workforce-infrastructure.applications.items.0.items.6')
                ],
                secondaryList: {
                    title: t('smart-workforce-infrastructure.applications.items.0.deployment.title'),
                    items: [
                        t('smart-workforce-infrastructure.applications.items.0.deployment.items.0'),
                        t('smart-workforce-infrastructure.applications.items.0.deployment.items.1'),
                        t('smart-workforce-infrastructure.applications.items.0.deployment.items.2'),
                        t('smart-workforce-infrastructure.applications.items.0.deployment.items.3'),
                        t('smart-workforce-infrastructure.applications.items.0.deployment.items.4')
                    ]
                },
                table: {
                    title: t('smart-workforce-infrastructure.applications.items.0.technical.title'),
                    headers: [t('smart-workforce-infrastructure.applications.items.0.technical.headers.0'), t('smart-workforce-infrastructure.applications.items.0.technical.headers.1')],
                    rows: [
                        [t('smart-workforce-infrastructure.applications.items.0.technical.rows.0.0'), t('smart-workforce-infrastructure.applications.items.0.technical.rows.0.1')],
                        [t('smart-workforce-infrastructure.applications.items.0.technical.rows.1.0'), t('smart-workforce-infrastructure.applications.items.0.technical.rows.1.1')],
                        [t('smart-workforce-infrastructure.applications.items.0.technical.rows.2.0'), t('smart-workforce-infrastructure.applications.items.0.technical.rows.2.1')],
                        [t('smart-workforce-infrastructure.applications.items.0.technical.rows.3.0'), t('smart-workforce-infrastructure.applications.items.0.technical.rows.3.1')],
                        [t('smart-workforce-infrastructure.applications.items.0.technical.rows.4.0'), t('smart-workforce-infrastructure.applications.items.0.technical.rows.4.1')]
                    ]
                },
                closing: t('smart-workforce-infrastructure.applications.items.0.outcome')
            },
            {
                title: t('smart-workforce-infrastructure.applications.items.1.title'),
                description: t('smart-workforce-infrastructure.applications.items.1.description'),
                icon: <FaBolt className="text-red-600" />,
                image: '/images/smartcities/solutions/connectivity.jpg',
                items: [
                    t('smart-workforce-infrastructure.applications.items.1.items.0'),
                    t('smart-workforce-infrastructure.applications.items.1.items.1'),
                    t('smart-workforce-infrastructure.applications.items.1.items.2')
                ],
                secondaryList: {
                    title: t('smart-workforce-infrastructure.applications.items.1.usecases.title'),
                    items: [
                        t('smart-workforce-infrastructure.applications.items.1.usecases.items.0'),
                        t('smart-workforce-infrastructure.applications.items.1.usecases.items.1'),
                        t('smart-workforce-infrastructure.applications.items.1.usecases.items.2'),
                        t('smart-workforce-infrastructure.applications.items.1.usecases.items.3')
                    ]
                },
                table: {
                    title: t('smart-workforce-infrastructure.applications.items.1.technical.title'),
                    headers: [t('smart-workforce-infrastructure.applications.items.1.technical.headers.0'), t('smart-workforce-infrastructure.applications.items.1.technical.headers.1')],
                    rows: [
                        [t('smart-workforce-infrastructure.applications.items.1.technical.rows.0.0'), t('smart-workforce-infrastructure.applications.items.1.technical.rows.0.1')],
                        [t('smart-workforce-infrastructure.applications.items.1.technical.rows.1.0'), t('smart-workforce-infrastructure.applications.items.1.technical.rows.1.1')],
                        [t('smart-workforce-infrastructure.applications.items.1.technical.rows.2.0'), t('smart-workforce-infrastructure.applications.items.1.technical.rows.2.1')],
                        [t('smart-workforce-infrastructure.applications.items.1.technical.rows.3.0'), t('smart-workforce-infrastructure.applications.items.1.technical.rows.3.1')]
                    ]
                },
                closing: t('smart-workforce-infrastructure.applications.items.1.outcome')
            }
        ]
    },
    policyOutcomes: {
        title: t('smart-workforce-infrastructure.policyOutcomes.title'),
        image: '/images/smartcities/solutions/infra.jpg',
        headers: [t('smart-workforce-infrastructure.policyOutcomes.headers.0'), t('smart-workforce-infrastructure.policyOutcomes.headers.1')],
        rows: [
            [t('smart-workforce-infrastructure.policyOutcomes.rows.0.0'), t('smart-workforce-infrastructure.policyOutcomes.rows.0.1')],
            [t('smart-workforce-infrastructure.policyOutcomes.rows.1.0'), t('smart-workforce-infrastructure.policyOutcomes.rows.1.1')],
            [t('smart-workforce-infrastructure.policyOutcomes.rows.2.0'), t('smart-workforce-infrastructure.policyOutcomes.rows.2.1')],
            [t('smart-workforce-infrastructure.policyOutcomes.rows.3.0'), t('smart-workforce-infrastructure.policyOutcomes.rows.3.1')],
            [t('smart-workforce-infrastructure.policyOutcomes.rows.4.0'), t('smart-workforce-infrastructure.policyOutcomes.rows.4.1')]
        ],
        closing: t('smart-workforce-infrastructure.policyOutcomes.closing')
    },
    technicalAdvantages: {
        title: t('smart-workforce-infrastructure.technicalAdvantages.title'),
        headers: [t('smart-workforce-infrastructure.technicalAdvantages.headers.0')], // Single column list style
        rows: [
            [t('smart-workforce-infrastructure.technicalAdvantages.rows.0.0')],
            [t('smart-workforce-infrastructure.technicalAdvantages.rows.1.0')],
            [t('smart-workforce-infrastructure.technicalAdvantages.rows.2.0')],
            [t('smart-workforce-infrastructure.technicalAdvantages.rows.3.0')],
            [t('smart-workforce-infrastructure.technicalAdvantages.rows.4.0')]
        ],
        closing: t('smart-workforce-infrastructure.technicalAdvantages.closing')
    }
})

export function getSolutionContent(slug: string, t: any) {
    switch (slug) {
        case 'ai-as-a-service':
            return getAiaasContent(t)
        case 'data-as-a-service':
            return getDaasContent(t)
        case 'ai-workforce-intel-dashboards':
            return getDashboardsContent(t)
        case 'jobmod-citizen-app':
            return getJobModContent(t)
        case 'smart-workforce-infrastructure':
            return getSmartInfrastructureContent(t)
        default:
            return null
    }
}
