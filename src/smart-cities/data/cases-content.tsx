import { CaseContent } from '@/smart-cities/components/cases'

const CASES: CaseContent[] = [
    {
        slug: 'portugal',
        hero: {
            title: 'Portugal: National Workforce Innovation Use Case (Europe Union Context)',
            subtitle:
                'National-scale validation of workforce intelligence, digital employability, and AI-driven labor services.',
            image: '/images/smartcities/platform-in-europe-portugal.png',
            products: ['RestartUs App', 'PIDOC Data Orchestration System', 'DaaS'],
            country: 'Portugal (Europe)',
            population: '~10,300,000',
            challenge:
                'Portugal faced an aging workforce, high youth emigration, fragmented employment systems, and limited real-time insight into skills demand, constraining workforce activation, reskilling, and labor mobility at national scale.',
            solution:
                'RestartUs deployed its full AI-powered workforce platform in Portugal, unifying workforce intelligence, job aggregation, digital workforce identities, citizen mobile access, engagement incentives, and analytics dashboards into a single national infrastructure.',
            result:
                'The deployment attracted **20,000+ registered workers** across **5+ countries**, issued **200,000+ engagement tokens**, and mapped multi-sector workforce data across healthcare, hospitality, retail, and logistics. Engagement with **eight municipalities** validated demand for localized workforce intelligence, establishing Portugal as a replicable reference model for EU and global markets.',
        },
        sections: [
            {
                type: 'text',
                title: 'Overview',
                description:
                    'Portugal served as the launch environment for the full RestartUs platform, rapidly attracting **20,000+ registered workers** across multiple skill levels, including domestic and international users. The platform unified workforce intelligence data, job aggregation, and early engagement from municipal governments, validating demand for AI-driven workforce infrastructure.',
            },
            {
                type: 'text',
                title: 'Portugal as the Foundational Testbed',
                description:
                    'Portugal served as the primary development and validation environment for the RestartUs platform. The country offered:',
                bullets: [
                    'Diverse urban and regional labor conditions',
                    'Advanced public service digital adoption',
                    'Cross-border workforce mobility challenges',
                    'Multi-sector collaboration opportunities',
                ],
                closing:
                    'This environment allowed RestartUs to evolve from a conceptual model to a fully operational national workforce intelligence system. **Portugal acted as the pilot where core technologies, data models, and user workflows were validated with real populations.**',
            },
            {
                type: 'image-text',
                title: 'Population Context & Demographic Relevance',
                image: '/images/smartcities/cases/portugal-demographic.jpg',
                description:
                    "Portugal\u2019s characteristics made it an ideal, scalable test environment:",
                bullets: [
                    'Population: ~10 million',
                    'Aging workforce with high reskilling needs',
                    'High emigration rates among young workers',
                    'Digital public services aligned with EU standards',
                    'Strong national policy focus on labor mobility and workforce upskilling',
                ],
                closing:
                    'These conditions enabled **testing AI-driven workforce activation and national digital labor infrastructure** before broader deployment.',
                bg: 'gray',
            },
            {
                type: 'table',
                title: 'Platform Scale & Adoption Metrics',
                image: '/images/smartcities/cases/portugal-scale.png',
                description:
                    'During development, the platform reached **23,000+ users** across multiple countries, with Portugal forming the core user base.',
                headers: ['Metric', 'Insight'],
                rows: [
                    ['23,000+ registered users', 'Validated onboarding, retention, and UX'],
                    ['5+ countries accessing platform', 'Demonstrated cross-border workforce relevance'],
                    ['High-engagement users received tokens', 'Incentive models successfully validated'],
                    ['Multi-sector coverage', 'Data mapped across healthcare, hospitality, retail, logistics'],
                ],
                closing:
                    'This dataset underpinned **algorithm calibration, behavior modeling, and employability pathway optimization**.',
            },
            {
                type: 'text',
                title: 'Institutional & Ecosystem Engagement',
                description:
                    'RestartUs engaged municipalities, provincial authorities, national employment agencies, and workforce-aligned social support organizations to validate deployment at scale. Engagement focused on:',
                bullets: [
                    'Regional labor intelligence and analytics',
                    'Workforce activation and employability optimization',
                    'Education-to-employment alignment',
                    'AI-driven economic and sector planning',
                    'Integration of employment and social service systems',
                ],
                closing:
                    'These collaborations confirmed demand for unified workforce intelligence infrastructure connecting public administration, employment services, and social support ecosystems within a scalable digital framework.',
                bg: 'gray',
            },
            {
                type: 'logos',
                title: 'Official Institutional Partners',
                logos: [
                    { src: '/images/smartcities/cases/logos/logo-cascais.png', alt: 'Cascais', darkBg: true },
                    { src: '/images/smartcities/cases/logos/logo-iefp.png', alt: 'IEFP' },
                    { src: '/images/smartcities/cases/logos/logo-inst3.png', alt: 'Institution 3' },
                    { src: '/images/smartcities/cases/logos/logo-inst4.png', alt: 'Institution 4' },
                    { src: '/images/smartcities/cases/logos/logo-inst5.png', alt: 'Institution 5' },
                    { src: '/images/smartcities/cases/logos/logo-inst6.png', alt: 'Institution 6' },
                    { src: '/images/smartcities/cases/logos/logo-inst7.png', alt: 'Institution 7', darkBg: true },
                    { src: '/images/smartcities/cases/logos/logo-inst8.png', alt: 'Institution 8' },
                ],
            },
            {
                type: 'table',
                title: 'POC Validation of Full Platform Stack',
                description: 'Portugal tested the complete RestartUs ecosystem:',
                headers: ['Component', 'Deployment Status in Portugal'],
                rows: [
                    ['AI Workforce Intelligence (AIaaS)', 'Model training and behavioral mapping validated'],
                    ['Data-as-a-Service (DaaS)', 'Multi-layer workforce data structure tested'],
                    ['Mobile Platform (JM1)', 'User onboarding, guidance, and job matching validated'],
                    ['Reward Token Economy', 'Incentive system live with transactional data'],
                    ['Dashboards & Insights', 'Workforce trends analyzed with local partners'],
                ],
                closing: 'Portugal became a **reference model for replication** in other nations.',
                bg: 'gray',
            },
            {
                type: 'text',
                title: 'Token Reward Economy \u2014 Results',
                description:
                    'To increase user engagement and long-term retention, participants earned **stable digital tokens**. These tokens were redeemable with approved partner organizations and could be used within the platform marketplace.',
                bullets: [
                    '200,000+ tokens issued',
                    'High user participation across skills and employment pathways',
                    'Seamless integration with education, training, and service partners',
                    'Incentives directly linked to real employment and upskilling opportunities',
                    'Circular value model successfully tested and validated',
                    'Proven **\u201cEarn \u2192 Engage \u2192 Learn \u2192 Work\u201d** participation loop',
                ],
                closing:
                    'These results demonstrate that well-designed digital incentives can sustainably increase workforce participation when aligned with real-world employment outcomes.',
            },
            {
                type: 'logos',
                title: 'Official Marketplace Partners',
                description:
                    'Multinational education providers and professional training organizations were onboarded as official marketplace partners, offering accredited learning, upskilling, and employment-related services.',
                logos: [
                    { src: '/images/smartcities/cases/marketplace/logo-mkt1.png', alt: 'Marketplace Partner 1' },
                    { src: '/images/smartcities/cases/marketplace/logo-mkt2.png', alt: 'Marketplace Partner 2' },
                    { src: '/images/smartcities/cases/marketplace/logo-mkt3.png', alt: 'Marketplace Partner 3' },
                    { src: '/images/smartcities/cases/marketplace/logo-mkt4.png', alt: 'Marketplace Partner 4' },
                ],
            },
            {
                type: 'table',
                title: 'Policy-Level Insights From Portugal Deployment',
                headers: ['Policy Dimension', 'Insight Produced'],
                rows: [
                    ['Skill shortages', 'Healthcare, hospitality, technology, logistics'],
                    ['Migration patterns', 'Youth outbound movement to EU markets'],
                    ['Reskilling impacts', 'Training linked to job outcomes improves retention'],
                    ['Sector demand growth', 'Forecasted increases in tourism and care industries'],
                    ['Education alignment gaps', 'Need for employer-verified digital skills pathways'],
                ],
                closing:
                    "These insights illustrate the platform\u2019s potential to **support national workforce planning and policy decision-making**.",
                bg: 'gray',
            },
            {
                type: 'press',
                title: 'Press & Media',
                description:
                    'RestartUs has been featured across **social media platforms**, **printed newspapers**, and **leading specialized media outlets** at both national and European levels. Our work in **AI, workforce systems, and labor market infrastructure** has been covered by respected publications focused on **technology, public policy, education, and digital transformation**, reflecting growing interest in our solutions and their real-world impact. We maintain an active presence across key digital channels to engage policymakers, industry leaders, and the broader workforce innovation community.',
                articles: [
                    {
                        title: 'RestartUs lan\u00e7a portal para apoiar imigrantes em Portugal',
                        publication: 'Empreendedor',
                        url: 'https://www.empreendedor.com/news/restartus-lanca-portal-para-apoiar-imigrantes-em-portugal',
                        image: '/images/smartcities/cases/press/empreendedor.png',
                    },
                    {
                        title: "Jovens lan\u00e7am \u2018Google do emprego\u2019 com milhares de vagas de trabalho",
                        publication: 'Link to Leaders',
                        url: 'https://linktoleaders.com/jovens-lancam-google-do-emprego-com-milhares-de-vagas-de-trabalho/',
                        image: '/images/smartcities/cases/press/link-to-leaders.png',
                    },
                    {
                        title: 'Altice Portugal atribui pr\u00e9mios de inova\u00e7\u00e3o a projetos da academia e startups',
                        publication: 'Forbes Portugal',
                        url: 'https://www.forbespt.com/altice-portugal-atribui-premios-de-inovacao-a-projetos-da-academia-e-startups/',
                        image: '/images/smartcities/cases/press/forbes-portugal.png',
                    },
                    {
                        title: 'RestartUs promete ajudar imigrantes com recoloca\u00e7\u00e3o profissional em Portugal',
                        publication: 'Postal.pt',
                        url: 'https://postal.pt/economia/restartus-promete-ajudar-imigrantes-com-recolocacao-profissional-em-portugal/',
                        image: '/images/smartcities/cases/press/postal-pt.png',
                    },
                    {
                        title: 'Plataforma RestartUs chega a Portugal',
                        publication: 'PME Magazine',
                        url: 'https://pmemagazine.sapo.pt/plataforma-restartus-chega-a-portugal/',
                        image: '/images/smartcities/cases/press/pme-magazine.png',
                    },
                    {
                        title: 'Plataforma usa conceito de cidades inteligentes para gerar mais emprego',
                        publication: 'The Next Big Idea',
                        url: 'https://thenextbigidea.pt/plataforma-usa-conceito-de-cidades-inteligentes-para-gerar-mais-emprego/',
                        image: '/images/smartcities/cases/press/the-next-big-idea.png',
                    },
                ],
            },
            {
                type: 'table',
                title: 'Strategic Value of the Portugal Use Case',
                headers: ['Category', 'Contribution'],
                rows: [
                    ['Technical validation', 'Platform tested at national scale'],
                    ['Behavioral insights', 'User adoption and engagement patterns modeled'],
                    ['Data governance alignment', 'Compliant with EU standards'],
                    ['Replication model', 'Framework exportable to other countries'],
                ],
                closing:
                    '**Portugal serves as a baseline for deploying RestartUs across Europe and Lusophone nations.**',
            },
        ],
    },
    {
        slug: 'angola',
        hero: {
            title: 'Angola (Africa) Use Case: Foundational Workforce Intelligence for National Transformation',
            subtitle:
                'Leveraging AI and data to accelerate national labor formalization, upskilling, and economic diversification.',
            image: '/images/smartcities/angola-national-pilot.png',
            products: ['PIDOC Data Orchestration System', 'RestartUs App'],
            country: 'Angola (Africa)',
            population: '~35,000,000',
            challenge:
                'Angola faces fragmented labor data, high workforce informality, strong outbound migration, and limited digital infrastructure for employment and skills planning\u2014especially across youth and rural populations\u2014constraining economic diversification and policy execution.',
            solution:
                'RestartUs introduced an AI-powered workforce intelligence platform and proposed integrated data collaboration with INEFOP, combining national workforce data infrastructure, citizen mobile access, and policy dashboards to support formalization, upskilling, and labor planning at scale.',
            result:
                'The platform attracted workers seeking domestic and cross-border employment and enabled access to datasets representing approximately 10% of the active labor force, establishing a foundation for predictive labor analytics, skills transition planning, and a potential national pilot for unified workforce governance.',
        },
        sections: [
            {
                type: 'text',
                title: 'Overview',
                description:
                    'In Angola, the platform attracted a significant number of workers seeking employment opportunities outside the country. RestartUs proposed integrated workforce data flows with INEFOP, Angola\u2019s National Institute for Employment and Vocational Training, which expressed interest in advancing a national pilot deployment.',
            },
            {
                type: 'image-text',
                title: 'Strategic Opportunity',
                image: '/images/smartcities/cases/angola-strategic-photo.jpg',
                logoOverlay: '/images/smartcities/cases/angola-inefop-logo.png',
                description:
                    'Angola represents a high-value environment to deploy RestartUs technology at **national scale**, aligned with country\u2019s priorities around:',
                bullets: [
                    'Employment growth and workforce formalization',
                    'Digital public service expansion',
                    'Economic diversification beyond petroleum',
                    'Upskilling and vocational development for youth',
                    'Rural workforce inclusion',
                ],
                closing:
                    'With approximately **10% of the workforce represented in existing data collaborations**, Angola provides a robust operational foundation to advance **AI-driven labor analytics, employability pathways, and unified workforce infrastructure**.',
                bg: 'gray',
            },
            {
                type: 'image-text',
                title: 'Economic Context & Public Sector Alignment',
                image: '/images/smartcities/cases/angola-economic-context.jpg',
                description:
                    'Angola is entering a national modernization phase characterized by:',
                bullets: [
                    'Post-petroleum diversification and sectoral development',
                    'Digital transformation across public services',
                    'Formalization and upskilling of labor markets',
                    'Youth employment and vocational programs',
                    'Rural labor inclusion',
                ],
                closing:
                    'These priorities demand **data-driven workforce planning and AI-enabled talent pipelines**, which RestartUs delivers through a structured national platform.',
            },
            {
                type: 'table',
                title: 'Key Outcomes Enabled by RestartUs',
                headers: ['National Objective', 'Platform Outcome'],
                rows: [
                    ['Workforce diversification', 'Sector-based talent mapping and transition pathways'],
                    ['Employment digitalization', 'AI-powered national job placement engine'],
                    ['Rural inclusion & skills access', 'Mobile devices, kiosks, and low-bandwidth applications'],
                    ['Education & skills modernization', 'Skill-gap analytics and AI-adaptive learning'],
                    ['Formalizing informal labor', 'Verified digital identity, work history, and data capture'],
                ],
                closing:
                    'The platform produces **citizen-level employability profiles** and **macro-level workforce intelligence dashboards** to inform national labor strategy and economic planning.',
                bg: 'gray',
            },
            {
                type: 'image-text',
                title: 'Data Scope: Current Achievements',
                image: '/images/smartcities/cases/angola-data-scope.jpg',
                description:
                    'Existing collaborations provide access to workforce datasets representing approximately **10% of Angola\u2019s active labor force appearing on the platform**. These datasets can enable:',
                bullets: [
                    'Talent classification across industries',
                    'Predictive labor mobility modeling',
                    'Informal-to-formal workforce onboarding',
                    'AI-guided skills transition planning',
                ],
                closing:
                    'This initial dataset forms a **national training baseline**, allowing future model refinement and validation.',
            },
            {
                type: 'text',
                title: 'Technology Deployment Strategy',
                description:
                    'RestartUs proposes a **three-pillar deployment approach** adaptable to policy priorities:',
                bullets: [
                    '**National Workforce Data Infrastructure**: Integrates with ministries, employment services, and national ID systems',
                    '**National Workforce Data Infrastructure**: Continuous ingestion of formal and informal labor data',
                    '**National Workforce Data Infrastructure**: Segmentation of workforce by province and industry',
                    '**Citizen-Centric Mobile & On-Site Access**: Local-language mobile app for employment support',
                    '**Citizen-Centric Mobile & On-Site Access**: Rural workforce access via Job Kiosk and iLearnBox IoT devices',
                    '**Citizen-Centric Mobile & On-Site Access**: Assistive UX designed for low literacy and low-tech environments',
                    '**Public Policy Dashboards**: National and provincial labor market mapping',
                    '**Public Policy Dashboards**: Real-time talent pipeline visibility for strategic sectors',
                    '**Public Policy Dashboards**: Workforce trends informing education, vocational, and migration policy',
                ],
                bg: 'gray',
            },
            {
                type: 'text',
                title: 'Strategic National Opportunities',
                description: 'Deployment in Angola enables:',
                bullets: [
                    'A national workforce observatory',
                    'Unified labor registry for formalization and compliance',
                    'Education-to-employment pipelines',
                    'AI-enabled sector distribution and migration planning',
                    'Cross-border workforce mobility insights within Southern Africa (SADC)',
                ],
                closing:
                    'This positions Angola as a **regional leader in AI-driven labor governance** and a model for **digital economic transformation in Africa**.',
            },
            {
                type: 'text',
                title: 'Potential Expansion Use Cases',
                description: '',
                bullets: [
                    'Public-private hiring pipelines for logistics, energy, construction, agriculture',
                    'Large-scale youth employment initiatives',
                    'Predictive skills planning for industrialization zones',
                    'Government-backed credential ledger for workers',
                    'ESG workforce reporting to support multinational investment',
                ],
                closing:
                    'These initiatives align with **national development goals, population growth, and sector diversification agendas**.',
                bg: 'gray',
            },
            {
                type: 'dark',
                title: 'Long-Term Vision',
                image: '/images/smartcities/cases/angola-long-term-vision.jpg',
                description:
                    'The long-term objective is to establish a national, AI-powered workforce infrastructure that operates as a core pillar of economic and social development\u2014capable of:',
                bullets: [
                    'Driving economic transition, industrial diversification, and sustainable growth',
                    'Enabling inclusive labour participation across urban, rural, and informal economies',
                    'Strengthening regional and international competitiveness through data-driven workforce planning',
                ],
                closing:
                    'As part of this evolution, **JobMod (JM1)** is envisioned as the next-generation citizen-facing application of the RestartUs platform\u2014extending national workforce intelligence directly into the hands of the population. Deployed through coordinated public communication and adoption initiatives, JobMod (JM1) serves as a scalable mobile gateway for employment, skills, and workforce services, accelerating participation at country level. Together, RestartUs and JobMod (JM1) form a unified digital ecosystem\u2014moving beyond a standalone service to become **strategic national workforce infrastructure**, designed for long-term scalability, public trust, and measurable economic impact.',
            },
        ],
    },
]

export function getCaseContent(slug: string): CaseContent | null {
    return CASES.find((c) => c.slug === slug) ?? null
}
