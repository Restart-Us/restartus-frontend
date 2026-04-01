'use client'

import React from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { Header } from '@/smart-cities/components/header'
import { Footer } from '@/shared/components/footer'
import { FiAward, FiUsers, FiBook, FiBriefcase, FiChevronRight } from 'react-icons/fi'
import { MdOutlineGavel } from 'react-icons/md'
import { getGamifiedContent } from '@/smart-cities/data/gamified-marketplace-content'

const STEP_ICONS = [FiAward, FiUsers, FiBook, FiBriefcase]

function bold(text: string) {
    return { __html: text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }
}

export function GamifiedMarketplacePage() {
    const locale = useLocale()
    const c = getGamifiedContent(locale)

    return (
        <div className="w-full bg-white flex flex-col min-h-screen">

            {/* ── Hero — matches case page format ─────────────────────────── */}
            <div className="relative w-full flex items-start pt-24 md:pt-32 pb-16 min-h-[540px]">
                <Header className="absolute top-0 left-0 z-50 w-full" />

                {/* Background image + overlay */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/smartcities/token-economy.png"
                        alt={c.hero.title}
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
                                {c.hero.title}
                            </h1>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {['JobMod (JM1)', 'RestartUs App', 'Reward Token Economy'].map((chip) => (
                                    <span key={chip} className="px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider">
                                        {chip}
                                    </span>
                                ))}
                            </div>
                            <p className="text-lg md:text-xl font-light text-white/85 leading-relaxed">
                                {c.hero.subtitle}
                            </p>
                        </div>

                        {/* Right: key facts boxes */}
                        <div className="flex flex-col order-2">
                            <div className="bg-white px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">{c.hero.modelLabel}</p>
                                <p className="text-gray-900 text-sm leading-relaxed">{c.hero.modelText}</p>
                            </div>
                            <div className="bg-white border-t border-neutral-200 px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">{c.hero.validatedLabel}</p>
                                <p className="text-gray-900 text-sm leading-relaxed">{c.hero.validatedText}</p>
                            </div>
                            <div className="bg-white border-t border-neutral-200 px-6 py-5">
                                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">{c.hero.engagementLabel}</p>
                                <p className="text-gray-900 text-sm leading-relaxed">{c.hero.engagementText}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Overview ─────────────────────────────────────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">{c.overview.title}</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-5" dangerouslySetInnerHTML={bold(c.overview.para1)} />
                    <p className="text-lg text-gray-700 leading-relaxed mb-5" dangerouslySetInnerHTML={bold(c.overview.para2)} />
                    <p className="text-lg text-gray-700 leading-relaxed mb-5" dangerouslySetInnerHTML={bold(c.overview.para3)} />
                    <p className="text-lg text-gray-700 leading-relaxed" dangerouslySetInnerHTML={bold(c.overview.para4)} />
                </div>
            </div>

            {/* ── Gamified Reward System — How It Works ────────────────────── */}
            <div className="w-full bg-gray-50 border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">{c.rewardSystem.title}</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8" dangerouslySetInnerHTML={bold(c.rewardSystem.description)} />

                    {/* 4-step cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {c.rewardSystem.steps.map((item, index) => {
                            const Icon = STEP_ICONS[index]
                            return (
                                <div key={index} className="bg-white border border-neutral-200 p-6 flex flex-col gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-red-600 flex items-center justify-center flex-shrink-0">
                                            <Icon className="w-5 h-5 text-white" />
                                        </div>
                                        <span className="text-sm font-bold uppercase tracking-widest text-red-600">
                                            {c.rewardSystem.stepLabel} {index + 1}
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
                            <p className="text-gray-700 leading-relaxed mb-3">{c.rewardSystem.earnIntro}</p>
                            <ul className="flex flex-col gap-2">
                                {c.rewardSystem.earnActions.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="text-gray-700 leading-relaxed mb-3" dangerouslySetInnerHTML={bold(c.rewardSystem.unlockIntro)} />
                            <ul className="flex flex-col gap-2">
                                {c.rewardSystem.unlockOptions.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed mt-6 italic">{c.rewardSystem.closing}</p>
                </div>
            </div>

            {/* ── The Reward Token Coin ─────────────────────────────────────── */}
            <div className="w-full bg-black border-b border-neutral-800">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-10 flex flex-col items-center">
                    <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6 text-center">
                        {c.tokenCoin.title}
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
                            alt={c.tokenCoin.title}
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
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">{c.b2b.title}</h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5" dangerouslySetInnerHTML={bold(c.b2b.intro)} />
                            <ul className="flex flex-col gap-3 mb-6">
                                {c.b2b.partnerBullets.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={bold(item)} />
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-700 leading-relaxed mb-3">{c.b2b.benefitsIntro}</p>
                            <ul className="flex flex-col gap-3">
                                {c.b2b.benefitsBullets.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed mt-6 italic" dangerouslySetInnerHTML={bold(c.b2b.closing)} />
                        </div>
                        {/* Image */}
                        <div className="order-1 md:order-2 relative w-full h-[280px] md:h-[420px]">
                            <Image
                                src="/images/smartcities/cases/gamified-b2b.jpg"
                                alt={c.b2b.title}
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
                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">{c.governance.title}</h2>
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6" dangerouslySetInnerHTML={bold(c.governance.intro)} />
                    <ul className="flex flex-col gap-3">
                        {c.governance.bullets.map((bullet, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 leading-relaxed">{bullet}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="text-lg text-gray-700 leading-relaxed mt-6 italic">{c.governance.closing}</p>
                </div>
            </div>

            {/* ── A Proven Engagement Model, Reimagined for Work ───────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">{c.provenModel.title}</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-5" dangerouslySetInnerHTML={bold(c.provenModel.intro)} />
                    <p className="text-gray-700 leading-relaxed mb-3">{c.provenModel.integratesIntro}</p>
                    <ul className="flex flex-col gap-3 mb-6">
                        {c.provenModel.integrates.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700">{item}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="text-lg text-gray-700 leading-relaxed" dangerouslySetInnerHTML={bold(c.provenModel.loopText + '<br /><strong>' + c.provenModel.loopValue + '</strong>')} />
                </div>
            </div>

            {/* ── Strategic Impact — dark ───────────────────────────────────── */}
            <div className="w-full bg-black text-white py-14 border-b border-neutral-800">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                    <h2 className="text-2xl md:text-3xl lg:text-[2.4rem] font-bold mb-4 leading-tight">
                        {c.strategicImpact.title}
                    </h2>
                    <p className="text-lg text-white/80 leading-relaxed mb-8">{c.strategicImpact.description}</p>
                    <ul className="flex flex-col gap-4 max-w-2xl">
                        {c.strategicImpact.bullets.map((item, index) => (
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
                                alt={c.portugal.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Text */}
                        <div className="order-2">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">{c.portugal.title}</h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5" dangerouslySetInnerHTML={bold(c.portugal.intro)} />
                            <ul className="flex flex-col gap-2 mb-6">
                                {c.portugal.redeemedBullets.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-700 leading-relaxed mb-3">{c.portugal.outcomesIntro}</p>
                            <ul className="flex flex-col gap-2 mb-6">
                                {c.portugal.outcomes.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700" dangerouslySetInnerHTML={bold(item)} />
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed italic" dangerouslySetInnerHTML={bold(c.portugal.closing)} />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── A New Category in WorkTech ────────────────────────────────── */}
            <div className="w-full bg-black text-white py-14">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-5">{c.newCategory.title}</h2>
                    <p className="text-lg text-white/80 leading-relaxed mb-5" dangerouslySetInnerHTML={bold(c.newCategory.para1)} />
                    <p className="text-lg text-white/80 leading-relaxed" dangerouslySetInnerHTML={bold(c.newCategory.para2)} />
                </div>
            </div>

            <Footer />
        </div>
    )
}
