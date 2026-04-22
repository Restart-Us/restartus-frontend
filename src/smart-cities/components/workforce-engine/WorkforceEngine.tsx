'use client'
import Link from 'next-intl/link'
import { useTranslations } from 'next-intl'
import { Button } from '@/shared/components/ui/button'

export function WorkforceEngine() {
    const t = useTranslations('WorkforceEngine')

    return (
        <section className="w-full bg-gray-50">
            <div className="px-4 md:px-8 max-w-screen-2xl mx-auto w-full py-16 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center xl:mx-20">
                    {/* Left on desktop, second on mobile */}
                    <div className="flex flex-col gap-6 order-2 lg:order-1">
                        <h2 className="text-[22px] md:text-4xl lg:text-5xl font-semibold leading-tight text-black">
                            {t('title')}
                        </h2>
                        <p className="text-[17px] md:text-lg text-black leading-relaxed">
                            {t('description')}
                        </p>
                        <div className="mt-2">
                            <Link href="/smartcities/solutions/jobmod-citizen-app">
                                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-none font-semibold">
                                    {t('learnMore')}
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right on desktop, first on mobile */}
                    <div className="relative w-full aspect-video bg-black overflow-hidden order-1 lg:order-2">
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        >
                            <source src="/videos/multi-agent.mp4" type="video/mp4" />
                        </video>
                    </div>
                </div>
            </div>
        </section>
    )
}
