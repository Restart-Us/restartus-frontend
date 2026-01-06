'use client'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Button } from '@/shared/components/ui/button'

export function JobMod() {
    const t = useTranslations('JobMod')

    return (
        <section className="w-full relative bg-white">
            {/* Top Gradient */}
            <div className="w-full h-16 bg-gradient-to-b from-gray-50 to-white" />

            <div className="px-4 md:px-8 max-w-screen-2xl mx-auto w-full py-8 md:py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center xl:mx-20">
                    {/* Left Content */}
                    <div className="flex flex-col gap-6">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-gray-900">
                            {t('title')}
                        </h2>

                        <p className="text-lg text-gray-600 leading-relaxed">
                            {t('description')}
                        </p>

                        <div className="flex gap-4 mt-4">
                            <Button
                                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-none"
                            >
                                {t('learnMore')}
                            </Button>
                            <Button
                                variant="outline"
                                className="border-red-600 text-red-600 hover:bg-red-50 px-6 py-3 rounded-none"
                            >
                                {t('explorePlatform')}
                            </Button>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative w-full h-[300px] lg:h-[600px]">
                        <Image
                            src="/images/smartcities/jobmod-image.png"
                            alt="JobMod"
                            fill
                            className="object-contain animate-float"
                        />
                    </div>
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
