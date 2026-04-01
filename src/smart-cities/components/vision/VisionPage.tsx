'use client'

import React from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { Header } from '@/smart-cities/components/header'
import { Footer } from '@/shared/components/footer'
import { FiChevronRight } from 'react-icons/fi'
import { getVisionContent } from '@/smart-cities/data/vision-content'

export function VisionPage() {
    const locale = useLocale()
    const c = getVisionContent(locale)

    return (
        <div className="w-full bg-white flex flex-col min-h-screen">

            {/* ── Hero ─────────────────────────────────────────────────────── */}
            <div className="relative w-full flex items-start pt-24 md:pt-32 pb-16 min-h-[540px]">
                <Header className="absolute top-0 left-0 z-50 w-full" />

                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/smartcities/vision/vision-hero.jpg"
                        alt={c.hero.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/75" />
                </div>

                <div className="relative z-10 w-full max-w-[1120px] mx-auto px-4 md:px-8">
                    <div className="max-w-3xl text-white">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                            {c.hero.title}
                        </h1>
                        <p className="text-lg md:text-xl font-light text-white/70 mb-8">
                            {c.hero.subtitle}
                        </p>
                        <p className="text-lg text-white/85 leading-relaxed mb-4">
                            {c.hero.para1}<strong>{c.hero.para1Bold}</strong>
                            {locale === 'zh'
                                ? '组成的核心引擎——从企业专业人士到非正式创业者——现在都可以通过单一的数字界面触达。'
                                : '—spanning corporate professionals to informal entrepreneurs—now reachable through a single digital interface.'}
                        </p>
                        <p className="text-lg text-white/85 leading-relaxed font-medium">
                            {c.hero.para2}
                        </p>
                    </div>
                </div>
            </div>

            {/* ── A New Era of Workforce Infrastructure ────────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                        <div className="order-2 md:order-1">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                                {c.newEra.title}
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                {c.newEra.para1}<strong>{c.newEra.para1Bold}</strong>
                                {locale === 'zh'
                                    ? '——一个协调的AI智能体网络，专为实时编排劳动力市场而设计。'
                                    : '—a coordinated network of AI agents designed to orchestrate labour markets in real time.'}
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                {c.newEra.para2}
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                {c.newEra.para3}<strong>{c.newEra.para3Bold}</strong>.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                {c.newEra.para4}<strong>{c.newEra.para4Bold}</strong>
                                {locale === 'zh'
                                    ? '——劳动力系统不再是被动响应的，而是持续优化、自适应且受战略治理的。'
                                    : '—where labour systems are no longer reactive, but continuously optimised, adaptive, and strategically governed.'}
                            </p>
                        </div>
                        <div className="order-1 md:order-2 relative w-full h-[280px] md:h-[420px]">
                            <Image
                                src="/images/smartcities/vision/vision-new-era.jpg"
                                alt={c.newEra.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Strategic Principles ─────────────────────────────────────── */}
            <div className="w-full bg-gray-50 border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-10">
                        {c.principles.title}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {c.principles.items.map((principle) => (
                            <div key={principle.number} className="border border-neutral-200 bg-white p-6 flex gap-4 items-start">
                                <div className="w-10 h-10 bg-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-white font-bold text-sm">{principle.number}</span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{principle.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{principle.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── A Disruptive MAS Paradigm for Work ───────────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                        <div className="order-2 md:order-1">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">
                                {c.masParadigm.title}
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                {c.masParadigm.intro}<strong>{c.masParadigm.introStrong}</strong>.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-3">{c.masParadigm.frameworkIntro}</p>
                            <ul className="flex flex-col gap-2 mb-6">
                                {c.masParadigm.frameworkBullets.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                {c.masParadigm.livingText}<strong>{c.masParadigm.livingStrong}</strong>
                                {locale === 'zh'
                                    ? '——随经济动态演进，而非被动应对。'
                                    : '—one that evolves dynamically with the economy, rather than reacting to it.'}
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-3">{c.masParadigm.shiftIntro}</p>
                            <ul className="flex flex-col gap-2 mb-6">
                                {c.masParadigm.shiftBullets.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed italic">
                                {c.masParadigm.closing}<strong>{c.masParadigm.closingStrong}</strong>
                                {locale === 'zh' ? '的技术基础。' : '.'}
                            </p>
                        </div>
                        <div className="order-1 md:order-2 relative w-full h-[280px] md:h-[500px]">
                            <Image
                                src="/images/smartcities/vision/vision-mas-paradigm.jpg"
                                alt={c.masParadigm.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Global Scale, Local Impact ────────────────────────────────── */}
            <div className="w-full bg-gray-50 border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                        <div className="order-1 relative w-full h-[280px] md:h-[420px]">
                            <Image
                                src="/images/smartcities/vision/vision-global-scale.jpg"
                                alt={c.globalScale.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="order-2">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                                {c.globalScale.title}
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">{c.globalScale.para1}</p>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">{c.globalScale.para2}</p>
                            <p className="text-lg text-gray-700 leading-relaxed">{c.globalScale.para3}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Shaping the Future of Work Together ──────────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                        <div className="order-2 md:order-1">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">
                                {c.shapingFuture.title}
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">{c.shapingFuture.intro}</p>
                            <p className="text-gray-700 leading-relaxed mb-3">{c.shapingFuture.longTermIntro}</p>
                            <ul className="flex flex-col gap-3 mb-6">
                                {c.shapingFuture.longTermBullets.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                {c.shapingFuture.closingLine1}<br />
                                <strong>{c.shapingFuture.closingLine2}</strong>
                            </p>
                        </div>
                        <div className="order-1 md:order-2 relative w-full h-[280px] md:h-[460px]">
                            <Image
                                src="/images/smartcities/vision/vision-shaping-future.jpg"
                                alt={c.shapingFuture.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Our Horizon — dark ───────────────────────────────────────── */}
            <div className="w-full bg-black text-white py-14 border-b border-neutral-800">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-8">{c.ourHorizon.title}</h2>
                    <p className="text-lg text-white/80 leading-relaxed mb-5 max-w-3xl">
                        {c.ourHorizon.para1}<strong className="text-white">{c.ourHorizon.para1Strong}</strong>
                        {locale === 'zh'
                            ? '——将我们的MAS（多智能体系统）架构与AI助手、劳动力数据基础设施和游戏化参与层相结合。这些组件共同构成统一、可互操作的技术栈，旨在为公共和企业环境中的下一代劳动力系统提供支持。'
                            : '—combining our MAS (Multi-Agent Systems) architecture with AI assistants, workforce data infrastructure, and gamified engagement layers. Together, these components form a unified, interoperable stack designed to power next-generation labour systems across public and enterprise environments.'}
                    </p>
                    <p className="text-lg text-white/80 leading-relaxed max-w-3xl">
                        {c.ourHorizon.para2}
                    </p>
                </div>
            </div>

            {/* ── Closing CTA — dark ───────────────────────────────────────── */}
            <div className="w-full bg-black text-white py-16">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                        {c.closingCta.line1}<br />
                        <span className="text-white/70">{c.closingCta.line2}</span>
                    </h2>
                </div>
            </div>

            <Footer />
        </div>
    )
}
