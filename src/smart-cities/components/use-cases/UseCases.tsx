'use client'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import Link from 'next-intl/link'

const CASES = [
    {
        id: 'portugal',
        image: '/images/smartcities/platform-in-europe-portugal.png',
        type: 'governance',
        href: '/cases/portugal'
    },
    {
        id: 'angola',
        image: '/images/smartcities/angola-national-pilot.png',
        type: 'governance',
        href: '/cases/angola'
    },
    {
        id: 'tokenEconomy',
        image: '/images/smartcities/token-economy.png',
        type: 'enterprise',
        href: '/solutions/gamified-marketplace'
    }
]

export function UseCases() {
    const t = useTranslations('UseCases')

    return (
        <section id="cases" className="w-full py-8 md:py-8 bg-gradient-to-br from-blue-50 to-gray-50">
            <div className="px-4 md:px-8 max-w-screen-2xl mx-auto w-full">
                <div className="xl:mx-20">
                    <h2 className="text-[22px] md:text-3xl lg:text-[2.4rem] font-semibold leading-tight mb-12 text-primary-900">
                        {t('title')}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:mx-20">
                    {CASES.map((useCase) => (
                        <Link
                            key={useCase.id}
                            href={useCase.href}
                            className="bg-white overflow-hidden rounded-none flex flex-col transition-all duration-300 hover:shadow-lg hover:scale-105"
                        >
                            {/* Image */}
                            <div className="relative w-full h-64 mb-4">
                                <Image
                                    src={useCase.image}
                                    alt={t(`${useCase.id}.title`)}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Parallelogram Tag */}
                            <div className="relative w-32 h-8 border-t border-blue-600 overflow-hidden text-blue-600 flex items-center justify-start pl-3 text-sm font-semibold">
                                <style jsx>{`
                                    div::before {
                                        content: "";
                                        display: block;
                                        position: absolute;
                                        left: calc(100% - 12px);
                                        bottom: 0px;
                                        width: 100%;
                                        border-top: 1px solid #2563eb;
                                        transform: rotate(-69deg) translate(-1px, 0px);
                                        transform-origin: 0px 0px;
                                    }
                                    div::after {
                                        content: "";
                                        display: block;
                                        position: absolute;
                                        left: 0px;
                                        bottom: 0px;
                                        width: calc(100% - 12px);
                                        border-top: 1px solid #2563eb;
                                    }
                                `}</style>
                                {t(useCase.type)}
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col gap-4 flex-1">
                                <h3 className="text-xl font-semibold text-black leading-tight">
                                    {t(`${useCase.id}.title`)}
                                </h3>

                                {/* Products */}
                                <div>
                                    <p className="text-sm font-semibold text-red-600 mb-2">
                                        {t('productsLabel')}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {(t.raw(`${useCase.id}.products`) as string[]).map((product, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded-none"
                                            >
                                                {product}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Country or Achievement */}
                                {useCase.id === 'tokenEconomy' ? (
                                    <div>
                                        <p className="text-sm font-semibold text-blue-600 mb-2">
                                            {t('achievementLabel')}
                                        </p>
                                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-none">
                                            {t(`${useCase.id}.achievement`)}
                                        </span>
                                    </div>
                                ) : (
                                    <>
                                        <div>
                                            <p className="text-sm font-semibold text-pink-600 mb-2">
                                                {t('countryLabel')}
                                            </p>
                                            <span className="inline-block px-3 py-1 bg-pink-100 text-pink-700 text-sm rounded-none">
                                                {t(`${useCase.id}.country`)}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-blue-600 mb-2">
                                                {t('populationLabel')}
                                            </p>
                                            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-none">
                                                {t(`${useCase.id}.population`)}
                                            </span>
                                        </div>
                                    </>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
