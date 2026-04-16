'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next-intl/link'
import { useTranslations } from 'next-intl'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'

const CARDS = [
    { id: 'card4', image: '/images/smartcities/snart-workforce.jpg', slug: 'jobmod-citizen-app' },
    { id: 'card1', image: '/images/smartcities/ai-as-service.png', slug: 'ai-as-a-service' },
    { id: 'card2', image: '/images/smartcities/data-as-service.jpg', slug: 'data-as-a-service' },
    { id: 'card3', image: '/images/smartcities/ai-workforce.jpg', slug: 'ai-workforce-intel-dashboards' },
    { id: 'card5', image: '/images/smartcities/solutions/terminal.jpg', slug: 'smart-workforce-infrastructure' } // No slug for now
]

export function Solutions() {
    const t = useTranslations('Solutions')
    const scrollRef = useRef<HTMLDivElement>(null)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(true)

    const checkScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
            setCanScrollLeft(scrollLeft > 0)
            setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10) // -10 tolerance
        }
    }

    useEffect(() => {
        const el = scrollRef.current
        if (el) {
            el.addEventListener('scroll', checkScroll)
            // Initial check
            checkScroll()

            // Start at beginning (show first card fully)
            setTimeout(() => {
                el.scrollTo({ left: 0, behavior: 'instant' })
                checkScroll()
            }, 100)
        }
        return () => el?.removeEventListener('scroll', checkScroll)
    }, [])

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            // Get viewport width to determine card size
            const viewportWidth = window.innerWidth
            const isMobile = viewportWidth < 768

            // Mobile: card is ~90vw, Desktop: card is variable based on container
            const scrollAmount = isMobile
                ? viewportWidth * 0.9 + 24 // 90vw card + gap
                : scrollRef.current.clientWidth * 0.36 + 24 // ~36% of container + gap

            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            })
        }
    }

    return (
        <section id="solutions" className="w-full py-16 md:py-18 flex flex-col gap-4">
            <div className="px-4 md:px-4 max-w-screen-2xl mx-auto w-full">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 xl:mx-20">
                    <h2 className="text-[22px] md:text-[2.2rem] font-semibold leading-tight max-w-4xl text-primary-900">
                        {t('title')}
                    </h2>

                    <div className="flex gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full w-12 h-12 border-neutral-300 hover:bg-neutral-100 disabled:opacity-30"
                            onClick={() => scroll('left')}
                            disabled={!canScrollLeft}
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full w-12 h-12 border-neutral-300 hover:bg-neutral-100 disabled:opacity-30"
                            onClick={() => scroll('right')}
                            disabled={!canScrollRight}
                        >
                            <ArrowRight className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>

            <div className="w-full px-4 md:px-4 xl:pl-[calc((100vw-1536px)/2+96px)]">
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory scrollbar-hide"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {CARDS.map((card) => (
                        <Link
                            key={card.id}
                            href={card.slug ? `/smartcities/solutions/${card.slug}` : '#'}
                            className="relative flex-none w-[280px] h-[190px] md:w-[400px] md:h-[272px] lg:w-[36%] lg:h-[340px] rounded-none overflow-hidden snap-start cursor-pointer transition-transform duration-300 hover:scale-[1.01] block"
                        >
                            <Image
                                src={card.image}
                                alt={t(card.id)}
                                fill
                                sizes="(max-width: 768px) 280px, (max-width: 976px) 400px, 36vw"
                                className="object-cover"
                            />
                            {/* Box Shadow Overlay */}
                            <div
                                className="absolute inset-0 pointer-events-none"
                                style={{ boxShadow: 'inset 0 0 100px #000000e6' }}
                            />

                            {/* Content */}
                            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                                <div className="flex justify-between items-start w-full">
                                    <h3 className="text-white text-xl md:text-2xl font-medium max-w-[80%] leading-relaxed drop-shadow-md">
                                        {t(card.id)}
                                    </h3>
                                    {/* Arrow always visible, darker bg, smaller */}
                                    <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white shrink-0">
                                        <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
