'use client'

import React from 'react'
import Image from 'next/image'
import { Header } from '@/smart-cities/components/header'
import { Footer } from '@/shared/components/footer'
import { FiAward, FiUsers, FiBook, FiBriefcase, FiChevronRight } from 'react-icons/fi'
import { MdOutlineGavel } from 'react-icons/md'

const HOW_IT_WORKS = [
    {
        icon: FiAward,
        step: 'Earn',
        description:
            'Workers earn stable digital tokens by completing verified workforce actions: job applications, skill assessments, profile completions, training modules, and platform engagement.',
    },
    {
        icon: FiUsers,
        step: 'Engage',
        description:
            'Tokens create a tangible incentive loop that drives continued platform engagement, increasing user retention, profile completeness, and overall workforce data quality.',
    },
    {
        icon: FiBook,
        step: 'Learn',
        description:
            'Earned tokens unlock access to accredited training programs, vocational courses, and professional development resources offered by official marketplace partners.',
    },
    {
        icon: FiBriefcase,
        step: 'Work',
        description:
            'Active participation translates into better job matching, higher visibility to employers, and real employment outcomes—closing the loop between incentives and labor market results.',
    },
]

const EARN_ACTIONS = [
    'Completing training or certifications',
    'Applying for jobs and attending interviews',
    'Achieving employment milestones',
    'Participating in workforce or education programs',
]

const UNLOCK_OPTIONS = [
    'Advanced features and AI assistance',
    'Learning pathways and certifications',
    'Partner services and tools',
    'Marketplace offers and opportunities',
]

const GOVERNANCE_BULLETS = [
    'Public agencies can align incentives with national workforce priorities',
    'Programs can reward verified training, employment, and participation outcomes',
    'Governance frameworks can define rules for distribution and access',
]

const PROVEN_INTEGRATES = [
    'Autonomous AI guidance',
    'Verified employment and learning actions',
    'Gamified reward mechanics',
    'A live B2B workforce marketplace',
]

const STRATEGIC_IMPACT = [
    'Higher workforce participation and retention',
    'Stronger alignment between skills and jobs',
    'Measurable outcomes from training and employment programs',
    'Continuous workforce data and insights',
    'Scalable collaboration between public and private sectors',
]

const PORTUGAL_REDEEMED = [
    'training discounts',
    'vocational courses',
    'users benefits',
    'digital tools and services',
]

const PORTUGAL_OUTCOMES = [
    '**higher engagement and retention**',
    '**increased job-seeking activity**',
    '**successful partnerships with providers and local institutions**',
]

export function GamifiedMarketplacePage() {
    return (
        <div className="w-full bg-white flex flex-col min-h-screen">

            {/* ── Hero — matches case page format ─────────────────────────── */}
            <div className="relative w-full flex items-start pt-24 md:pt-32 pb-16 min-h-[540px]">
                <Header className="absolute top-0 left-0 z-50 w-full" />

                {/* Background image + overlay */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/smartcities/token-economy.png"
                        alt="Gamified Reward System Marketplace"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/75" />
                </div>

                {/* Content */}
                <div className="relative z-10 w-full max-w-[1120px] mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

                        {/* Left: title, chips, subtitle */}
                        <div className="text-white order-1">
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                                Our Gamified Reward System Marketplace
                            </h1>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {['JobMod (JM1)', 'RestartUs App', 'Reward Token Economy'].map((chip) => (
                                    <span key={chip} className="px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider">
                                        {chip}
                                    </span>
                                ))}
                            </div>
                            <p className="text-lg md:text-xl font-light text-white/85 leading-relaxed">
                                Driving participation, skills growth, and economic mobility through intelligent incentives.
                            </p>
                        </div>

                        {/* Right: key facts boxes */}
                        <div className="flex flex-col order-2">
                            <div className="bg-white px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">Model</p>
                                <p className="text-gray-900 text-sm leading-relaxed">
                                    A closed-loop gamified engagement system that rewards real workforce activity with digital tokens—redeemable within an integrated B2B marketplace.
                                </p>
                            </div>
                            <div className="bg-white border-t border-neutral-200 px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">Validated</p>
                                <p className="text-gray-900 text-sm leading-relaxed">
                                    200,000+ stable tokens issued across the Portugal deployment, actively redeemed for training, courses, tools, and services.
                                </p>
                            </div>
                            <div className="bg-white border-t border-neutral-200 px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">Engagement Loop</p>
                                <p className="text-gray-900 text-sm leading-relaxed">
                                    Engage → Learn → Apply → Work → Unlock Value
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Overview ─────────────────────────────────────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">Overview</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-5">
                        RestartUs has deployed a <strong>gamified engagement system</strong> that rewards real workforce activity with digital points—proven to increase user participation, retention, and progression across the platform.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-5">
                        More than 200,000+ rewards have been issued through verified actions, and actively redeemed within an integrated <strong>B2B workforce marketplace</strong>, connecting workers with partner companies, training providers, and service organizations.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-5">
                        This creates a <strong>closed-loop engagement model</strong> where learning, applying, and working translate into tangible value inside the platform.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        This approach is not new in consumer environments—platforms like TikTok, YouTube, airline loyalty programs such as Qantas Frequent Flyer, and retail systems like Woolworths Rewards have demonstrated how <strong>gamified incentives drive consistent engagement at scale</strong>. RestartUs brings this proven model into WorkTech—re-engineered for employment, skills, and workforce systems—and embedded into <strong>JobMod (JM1)</strong>.
                    </p>
                </div>
            </div>

            {/* ── Gamified Reward System — How It Works ────────────────────── */}
            <div className="w-full bg-gray-50 border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">Gamified Reward System</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                        The platform uses a <strong>points-based incentive system</strong> designed to encourage continuous engagement and progression.
                    </p>

                    {/* 4-step cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {HOW_IT_WORKS.map((item, index) => {
                            const Icon = item.icon
                            return (
                                <div key={index} className="bg-white border border-neutral-200 p-6 flex flex-col gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-red-600 flex items-center justify-center flex-shrink-0">
                                            <Icon className="w-5 h-5 text-white" />
                                        </div>
                                        <span className="text-sm font-bold uppercase tracking-widest text-red-600">
                                            Step {index + 1}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">{item.step}</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                                </div>
                            )
                        })}
                    </div>

                    {/* Earn / Unlock bullets */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <p className="text-gray-700 leading-relaxed mb-3">Users earn rewards for verified, outcome-based actions such as:</p>
                            <ul className="flex flex-col gap-2">
                                {EARN_ACTIONS.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                These rewards are not passive—they function as <strong>access keys within the platform</strong>, unlocking:
                            </p>
                            <ul className="flex flex-col gap-2">
                                {UNLOCK_OPTIONS.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed mt-6 italic">
                        This transforms engagement into progression—where every action moves the user forward.
                    </p>
                </div>
            </div>

            {/* ── The Reward Token Coin ─────────────────────────────────────── */}
            <div className="w-full bg-black border-b border-neutral-800">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-10 flex flex-col items-center">
                    <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6 text-center">
                        The RestartUs Reward Token
                    </h2>
                    <div
                        className="relative flex items-center justify-center"
                        style={{
                            filter: 'drop-shadow(0 0 30px rgba(220, 38, 38, 0.6)) drop-shadow(0 0 60px rgba(220, 38, 38, 0.3))',
                            animation: 'floatCoin 4s ease-in-out infinite',
                        }}
                    >
                        <Image
                            src="/images/smartcities/moedas.png"
                            alt="RestartUs Reward Token"
                            width={280}
                            height={280}
                            className="object-contain"
                        />
                    </div>
                    <style jsx global>{`
                        @keyframes floatCoin {
                            0%, 100% { transform: translateY(0px); }
                            50% { transform: translateY(-14px); }
                        }
                    `}</style>
                </div>
            </div>

            {/* ── B2B Marketplace for Workforce Services ───────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                        {/* Text */}
                        <div className="order-2 md:order-1">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">
                                B2B Marketplace for Workforce Services
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                At its core, the platform operates as a <strong>B2B marketplace ecosystem</strong>, where:
                            </p>
                            <ul className="flex flex-col gap-3 mb-6">
                                {[
                                    '**Enterprises** offer training, tools, certifications, and employment-related services',
                                    '**Education providers** distribute accredited programs and upskilling pathways',
                                    '**Service partners** connect with verified, skills-mapped workforce segments',
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: item.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }} />
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-700 leading-relaxed mb-3">Partners benefit from:</p>
                            <ul className="flex flex-col gap-3">
                                {[
                                    'AI-driven matching to real workforce demand',
                                    'Access to qualified, verified user profiles',
                                    'Performance-based engagement tied to outcomes',
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed mt-6 italic">
                                This creates a <strong>demand-led ecosystem</strong>, where services are pulled by user needs—not pushed through ads.
                            </p>
                        </div>
                        {/* Image */}
                        <div className="order-1 md:order-2 relative w-full h-[280px] md:h-[420px]">
                            <Image
                                src="/images/smartcities/cases/gamified-b2b.jpg"
                                alt="B2B Marketplace for Workforce Services"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Governance & Institutional Alignment ─────────────────────── */}
            <div className="w-full bg-gray-50 border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="flex items-start gap-4 mb-6">
                        <div className="w-10 h-10 bg-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <MdOutlineGavel className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
                            Governance & Institutional Alignment
                        </h2>
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        While marketplace-driven, the system supports <strong>light-touch participation from governments and institutions</strong>:
                    </p>
                    <ul className="flex flex-col gap-3">
                        {GOVERNANCE_BULLETS.map((bullet, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 leading-relaxed">{bullet}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="text-lg text-gray-700 leading-relaxed mt-6 italic">
                        This ensures alignment with policy goals—without limiting innovation or private-sector participation.
                    </p>
                </div>
            </div>

            {/* ── A Proven Engagement Model, Reimagined for Work ───────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">
                        A Proven Engagement Model, Reimagined for Work
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-5">
                        Consumer platforms have shown that <strong>gamification drives behavior</strong>. RestartUs applies the same mechanics to workforce systems—combined with AI and verified outcomes.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-3">Unlike traditional platforms, JobMod (JM1) integrates:</p>
                    <ul className="flex flex-col gap-3 mb-6">
                        {PROVEN_INTEGRATES.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700">{item}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        This creates a <strong>continuous engagement loop</strong>:<br />
                        <strong>Engage → Learn → Apply → Work → Unlock Value</strong>
                    </p>
                </div>
            </div>

            {/* ── Strategic Impact — dark ───────────────────────────────────── */}
            <div className="w-full bg-black text-white py-14 border-b border-neutral-800">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                    <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-bold mb-4 leading-tight">
                        Strategic Impact
                    </h2>
                    <p className="text-lg text-white/80 leading-relaxed mb-8">This model enables:</p>
                    <ul className="flex flex-col gap-4 max-w-2xl">
                        {STRATEGIC_IMPACT.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <FiChevronRight className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                                <span className="text-lg text-neutral-200 leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* ── Portugal Use Case — Verified Results ─────────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                        {/* Image */}
                        <div className="order-1 relative w-full h-[280px] md:h-[400px]">
                            <Image
                                src="/images/smartcities/cases/gamified-portugal.jpg"
                                alt="Portugal Use Case — Verified Results"
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Text */}
                        <div className="order-2">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">
                                Portugal Use Case — Verified Results
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                During deployment in Portugal, the system issued <strong>over 200,000 digital rewarding coins</strong> to platform users that were redeemed for:
                            </p>
                            <ul className="flex flex-col gap-2 mb-6">
                                {PORTUGAL_REDEEMED.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-700 leading-relaxed mb-3">Outcomes demonstrated:</p>
                            <ul className="flex flex-col gap-2 mb-6">
                                {PORTUGAL_OUTCOMES.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700" dangerouslySetInnerHTML={{ __html: item.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }} />
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed italic">
                                This validated our solution as a <strong>scalable incentive model</strong> tied to national labor goals.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── A New Category in WorkTech ────────────────────────────────── */}
            <div className="w-full bg-black text-white py-14">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-5">A New Category in WorkTech</h2>
                    <p className="text-lg text-white/80 leading-relaxed mb-5">
                        While gamified systems are widely used in consumer platforms—and increasingly explored in AI ecosystems—<strong>no workforce platform has operationalized this model at scale</strong>.
                    </p>
                    <p className="text-lg text-white/80 leading-relaxed">
                        RestartUs and JobMod introduce a new category:<br />
                        <strong>AI-powered, gamified workforce marketplaces</strong>—where individuals, enterprises, and institutions are aligned through real, measurable progress.
                    </p>
                </div>
            </div>

            <Footer />
        </div>
    )
}
