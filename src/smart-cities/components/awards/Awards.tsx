'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const AWARDS = [
  {
    id: 'saasies',
    logo: '/images/smartcities/awards-ies.png',
    logoAlt: 'The SaaS-ies Awards',
    scale: 1.4 // Adjust this value (0.5 to 2.0) to resize the logo
  },
  {
    id: 'altice',
    logo: '/images/smartcities/awards-altice.jpg',
    logoAlt: 'Altice Telecom',
    scale: 1.2 // Adjust this value (0.5 to 2.0) to resize the logo
  },
  {
    id: 'optus',
    logo: '/images/smartcities/awards-optus.png',
    logoAlt: 'OPTUS Telecom',
    scale: 2.5 // Adjust this value (0.5 to 2.0) to resize the logo
  },
  {
    id: 'websummit',
    logo: '/images/smartcities/awards-web-summit.png',
    logoAlt: 'Web Summit',
    scale: 1.0 // Adjust this value (0.5 to 2.0) to resize the logo
  },
  {
    id: 'singularity',
    logo: '/images/smartcities/awards-singularity.jpg',
    logoAlt: 'Singularity University',
    scale: 1.6 // Adjust this value (0.5 to 2.0) to resize the logo
  }
]

export function Awards() {
  const t = useTranslations('Awards')

  return (
    <section className="w-full py-8 md:py-8 px-4 md:px-8 bg-white">
      <div className="max-w-screen-2xl mx-auto">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={40}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 10000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }}
          navigation={true}
          pagination={{
            clickable: true
          }}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 30
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 35
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 40
            }
          }}
          className="awards-swiper"
        >
          {AWARDS.map((award) => (
            <SwiperSlide key={award.id}>
              <div className="relative flex flex-col items-center justify-center px-12 sm:px-16 md:px-24 py-8 md:py-16 h-[400px] sm:h-[450px]">
                {/* Laurel frame - left side */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-20 h-48 sm:w-28 sm:h-56 md:w-32 md:h-64 opacity-15">
                  <Image
                    src="/images/smartcities/laurel-wreath.svg"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 80px, (max-width: 768px) 112px, 128px"
                    className="object-contain"
                  />
                </div>

                {/* Laurel frame - right side (mirrored) */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-20 h-48 sm:w-28 sm:h-56 md:w-32 md:h-64 opacity-15 scale-x-[-1]">
                  <Image
                    src="/images/smartcities/laurel-wreath.svg"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 80px, (max-width: 768px) 112px, 128px"
                    className="object-contain"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center gap-3 sm:gap-4 md:gap-5 text-center w-full px-2 sm:px-4 md:px-6">
                  {/* Title - fixed height */}
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 leading-tight h-[56px] sm:h-[64px] flex items-center justify-center">
                    {t(`${award.id}.title`)}
                  </h3>

                  {/* Description - fixed height with overflow handling */}
                  <div className="h-[84px] sm:h-[96px] md:h-[108px] flex items-center justify-center w-full max-w-md px-2">
                    <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed line-clamp-4">
                      {t(`${award.id}.description`)}
                    </p>
                  </div>

                  {/* Logo - consistent position */}
                  <div className="relative w-32 h-12 sm:w-40 sm:h-14 md:w-48 md:h-16 flex items-center justify-center p-2">
                    <Image
                      src={award.logo}
                      alt={award.logoAlt}
                      fill
                      sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 192px"
                      className="object-contain grayscale opacity-70 p-1"
                      style={{ transform: `scale(${award.scale})` }}
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`

        .awards-swiper .swiper-button-next,
        .awards-swiper .swiper-button-prev {
          color: #4b5563;
          width: auto;
          height: auto;
          background: transparent;
          border: none;
        }

        .awards-swiper .swiper-button-next:after,
        .awards-swiper .swiper-button-prev:after {
          font-size: 40px;
          font-weight: bold;
        }

        .awards-swiper .swiper-button-next:hover,
        .awards-swiper .swiper-button-prev:hover {
          color: #1f2937;
        }

        .awards-swiper .swiper-pagination-bullet {
          background: #d1d5db;
          opacity: 1;
          width: 10px;
          height: 10px;
        }

        .awards-swiper .swiper-pagination-bullet-active {
          background: #4b5563;
          width: 24px;
          border-radius: 5px;
        }
      `}</style>
    </section>
  )
}
