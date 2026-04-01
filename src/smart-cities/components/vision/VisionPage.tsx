'use client'

import React from 'react'
import Image from 'next/image'
import { Header } from '@/smart-cities/components/header'
import { Footer } from '@/shared/components/footer'
import { FiChevronRight } from 'react-icons/fi'

const STRATEGIC_PRINCIPLES = [
    {
        number: '1',
        title: 'Autonomous Intelligence at Scale',
        description:
            'Our MAS architecture is engineered to act, not just analyse—coordinating employment pathways, simulating economic scenarios, and executing workforce strategies across systems in real time.',
    },
    {
        number: '2',
        title: 'Data-Driven Decision Sovereignty',
        description:
            'We unify fragmented labour and skills data into continuous intelligence layers, enabling governments and enterprises to operate with precision, foresight, and measurable outcomes.',
    },
    {
        number: '3',
        title: 'Universal Workforce Enablement',
        description:
            'From advanced digital economies to low-connectivity environments, our platforms ensure inclusive access—bridging formal and informal labour markets through adaptive, AI-driven interfaces.',
    },
    {
        number: '4',
        title: 'Circular Economic Value Systems',
        description:
            'Through tokenised incentives and gamified engagement, we align workforce participation with real economic outcomes—creating self-reinforcing systems of productivity, learning, and mobility.',
    },
]

const MAS_FRAMEWORK = [
    'Autonomous agents specialised in employment, skills, and economic modelling',
    'Continuous orchestration between citizens, enterprises, and institutions',
    'Real-time adaptation to labour demand, policy shifts, and market signals',
]

const STRUCTURAL_SHIFT = [
    'From job search → to AI-orchestrated employment',
    'From static policy → to adaptive governance systems',
    'From fragmented tools → to unified, intelligent infrastructure',
]

const LONG_TERM_VISION = [
    'Global workforce intelligence networks across countries and industries',
    'AI-driven policy engines for economic and social planning',
    'Scalable, sovereign digital infrastructures for labour systems',
]

export function VisionPage() {
    return (
        <div className="w-full bg-white flex flex-col min-h-screen">

            {/* ── Hero ─────────────────────────────────────────────────────── */}
            <div className="relative w-full flex items-start pt-24 md:pt-32 pb-16 min-h-[540px]">
                <Header className="absolute top-0 left-0 z-50 w-full" />

                {/* Background image + overlay */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/smartcities/vision/vision-hero.jpg"
                        alt="Our Vision"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/75" />
                </div>

                {/* Content */}
                <div className="relative z-10 w-full max-w-[1120px] mx-auto px-4 md:px-8">
                    <div className="max-w-3xl text-white">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                            Our Vision
                        </h1>
                        <p className="text-lg md:text-xl font-light text-white/70 mb-8">
                            Shaping the Future of Work with AI, Data, and Digital Governance
                        </p>
                        <p className="text-lg text-white/85 leading-relaxed mb-4">
                            We are operating in a world where 73% of humanity (6.04B people) is online. More importantly, there is a core engine of <strong>3.2 billion connected, active workers</strong>—spanning corporate professionals to informal entrepreneurs—now reachable through a single digital interface.
                        </p>
                        <p className="text-lg text-white/85 leading-relaxed font-medium">
                            This is not a connectivity milestone. It is the foundation for a new global workforce system.
                        </p>
                    </div>
                </div>
            </div>

            {/* ── A New Era of Workforce Infrastructure ────────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                        {/* Text */}
                        <div className="order-2 md:order-1">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                                A New Era of Workforce Infrastructure
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                RestartUs is building the next generation of workforce infrastructure: intelligent, autonomous, and globally interconnected. At the core of this transformation is a continuously evolving <strong>Multi-Agent System (MAS)</strong>—a coordinated network of AI agents designed to orchestrate labour markets in real time.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                This system does not simply digitise employment—it redefines it.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                By integrating autonomous intelligence, real-time data flows, and agentic orchestration, RestartUs enables nations and organisations to <strong>predict, simulate, and actively shape workforce dynamics</strong>.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Our vision goes beyond digital transformation. It establishes <strong>workforce sovereignty</strong>—where labour systems are no longer reactive, but continuously optimised, adaptive, and strategically governed.
                            </p>
                        </div>
                        {/* Image */}
                        <div className="order-1 md:order-2 relative w-full h-[280px] md:h-[420px]">
                            <Image
                                src="/images/smartcities/vision/vision-new-era.jpg"
                                alt="A New Era of Workforce Infrastructure"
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
                        Strategic Principles Guiding Our Vision
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {STRATEGIC_PRINCIPLES.map((principle) => (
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
                        {/* Text */}
                        <div className="order-2 md:order-1">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">
                                A Disruptive MAS Paradigm for Work
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                RestartUs is actively shaping a <strong>new class of AI systems dedicated entirely to work</strong>.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-3">Our MAS framework introduces:</p>
                            <ul className="flex flex-col gap-2 mb-6">
                                {MAS_FRAMEWORK.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                This creates a <strong>living workforce system</strong>—one that evolves dynamically with the economy, rather than reacting to it.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-3">The result is a structural shift:</p>
                            <ul className="flex flex-col gap-2 mb-6">
                                {STRUCTURAL_SHIFT.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed italic">
                                This is the technological foundation of the <strong>Future of Work</strong>.
                            </p>
                        </div>
                        {/* Image */}
                        <div className="order-1 md:order-2 relative w-full h-[280px] md:h-[500px]">
                            <Image
                                src="/images/smartcities/vision/vision-mas-paradigm.jpg"
                                alt="A Disruptive MAS Paradigm for Work"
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
                        {/* Image */}
                        <div className="order-1 relative w-full h-[280px] md:h-[420px]">
                            <Image
                                src="/images/smartcities/vision/vision-global-scale.jpg"
                                alt="Global Scale, Local Impact"
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Text */}
                        <div className="order-2">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                                Global Scale, Local Impact
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                RestartUs combines national policy alignment with scalable infrastructure, validated through deployments in Portugal and Angola. These implementations demonstrate how MAS-driven systems can operate across diverse economic and demographic conditions.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                Our next strategic frontier is China—where large-scale digital ecosystems, AI-driven governance, and workforce modernisation create a unique environment to scale autonomous labour intelligence.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Through interoperable systems and cross-border frameworks, we are enabling a globally connected workforce infrastructure with local adaptability.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Shaping the Future of Work Together ──────────────────────── */}
            <div className="w-full border-b border-neutral-100">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 py-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                        {/* Text */}
                        <div className="order-2 md:order-1">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-5">
                                Shaping the Future of Work Together
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-5">
                                RestartUs is not a single platform—it is a foundational layer for intelligent workforce ecosystems.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-3">Our long-term vision includes:</p>
                            <ul className="flex flex-col gap-3 mb-6">
                                {LONG_TERM_VISION.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <FiChevronRight className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We are defining a new category:<br />
                                <strong>AI-native workforce infrastructure powered by Multi-Agent Systems.</strong>
                            </p>
                        </div>
                        {/* Image */}
                        <div className="order-1 md:order-2 relative w-full h-[280px] md:h-[460px]">
                            <Image
                                src="/images/smartcities/vision/vision-shaping-future.jpg"
                                alt="Shaping the Future of Work Together"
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
                    <h2 className="text-2xl md:text-3xl font-semibold mb-8">Our Horizon</h2>
                    <p className="text-lg text-white/80 leading-relaxed mb-5 max-w-3xl">
                        As we expand into new strategic markets, RestartUs continues to evolve a <strong className="text-white">modular ecosystem of solutions</strong>—combining our MAS (Multi-Agent Systems) architecture with AI assistants, workforce data infrastructure, and gamified engagement layers. Together, these components form a unified, interoperable stack designed to power next-generation labour systems across public and enterprise environments.
                    </p>
                    <p className="text-lg text-white/80 leading-relaxed max-w-3xl">
                        Our next phase focuses on scaling across high-growth and digitally advancing regions, where workforce modernisation, AI adoption, and public–private collaboration are accelerating. This expansion will establish a globally connected, AI-orchestrated workforce ecosystem—where governments, enterprises, and institutions operate on a shared intelligence layer to drive employment, skills development, and economic growth.
                    </p>
                </div>
            </div>

            {/* ── Closing CTA — dark ───────────────────────────────────────── */}
            <div className="w-full bg-black text-white py-16">
                <div className="max-w-[1120px] mx-auto px-4 md:px-8 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                        A New Era of Workforce Infrastructure.<br />
                        <span className="text-white/70">Orchestrating the Future of Work.</span>
                    </h2>
                </div>
            </div>

            <Footer />
        </div>
    )
}
