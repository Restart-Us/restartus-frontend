'use client'
import Link from 'next-intl/link'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Button } from '@/shared/components/ui/button'

export function JobMod() {
    const t = useTranslations('JobMod')

    return (
        <section id="jobmod" className="w-full relative bg-white">
            {/* Top Gradient */}
            <div className="w-full h-16 bg-gradient-to-b from-gray-50 to-white" />

            <div className="px-4 md:px-8 max-w-screen-2xl mx-auto w-full ">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center xl:mx-20">
                    {/* Left on desktop, second on mobile */}
                    <div className="flex flex-col gap-6 order-2 lg:order-1">
                        <h2 className="text-[22px] md:text-4xl lg:text-5xl font-semibold leading-tight text-black">
                            {t('title')}
                        </h2>

                        <p className="text-[17px] md:text-lg text-black leading-relaxed">
                            {t('description')}
                        </p>

                        <div className="flex gap-4 mt-4">
                            <Link href="/smartcities/solutions/jobmod-citizen-app">
                                <Button
                                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-none font-semibold"
                                >
                                    {t('learnMore')}
                                </Button>
                            </Link>
                            <a href="https://jobmod.ai" target="_blank" rel="noopener noreferrer">
                                <Button
                                    variant="outline"
                                    className="border-red-600 text-red-600 hover:bg-red-50 px-6 py-3 rounded-none font-semibold"
                                >
                                    {t('explorePlatform')}
                                </Button>
                            </a>
                        </div>
                    </div>

                    {/* Right on desktop, first on mobile */}
                    <Link href="/smartcities/solutions/jobmod-citizen-app" className="relative w-full h-[300px] lg:h-[600px] cursor-pointer order-1 lg:order-2">
                        <Image
                            src="/images/smartcities/jobmod-image.png"
                            alt="JobMod"
                            fill
                            className="object-contain animate-float"
                        />
                    </Link>
                </div>
            </div>

            {/* Bottom Gradient */}
            <div className="w-full h-16 bg-gradient-to-b from-white to-gray-50" />

            <style jsx global>{`
                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-20px);
                    }
                }

                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>
        </section>
    )
}
