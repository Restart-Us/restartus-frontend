import { useLocale, useTranslations } from "next-intl";
import React from "react";
import Image from "next/image";

const Carousel = () => {
    const [locale, t] = [useLocale(), useTranslations('carouselSection')];

    return (
        <div className='w-full my-4 max-w-[1650px] mx-auto'>
            <h2 className='font-normal text-[1.1rem] leading-6 md:pl-7 text-gray-200 mb-4 px-5'>{t('title')}</h2>
            <div className="carousel carousel-center w-full p-4 mx-auto md:pl-7 space-x-4 rounded-box">
                <div className="carousel-item cursor-pointer relative rounded-box bg-[#1e1e1e] overflow-hidden">
                    <div className="relative w-full">
                        <Image
                            src="/images/renda-extra.jpg"
                            alt={t('itemTitle2')}
                            width={380}
                            height={250}
                            className="rounded-t-box w-full object-cover"
                            priority
                        />
                        <div className="p-4">
                            <h2 className="text-[#ffc451] text-xl font-medium mb-2">{t('itemTitle2')}</h2>
                            <p className="text-white">
                                {t('description2')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="carousel-item cursor-pointer relative rounded-box bg-[#1e1e1e] overflow-hidden">
                    <div className="relative w-full">
                        <Image
                            src="/images/curriculos.jpg"
                            alt={t('itemTitle1')}
                            width={380}
                            height={250}
                            className="rounded-t-box w-full object-cover"
                        />
                        <div className="p-4">
                            <h2 className="text-[#ffc451] text-xl font-medium mb-2">{t('itemTitle1')}</h2>
                            <p className="text-white">
                                {t('description1')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="carousel-item cursor-pointer relative rounded-box bg-[#1e1e1e] overflow-hidden">
                    <div className="relative w-full">
                        <Image
                            src="/images/certificados.jpg"
                            alt={t('itemTitle3')}
                            width={380}
                            height={250}
                            className="rounded-t-box w-full object-cover"
                        />
                        <div className="p-4">
                            <h2 className="text-[#ffc451] text-xl font-medium mb-2">{t('itemTitle3')}</h2>
                            <p className="text-white">
                                {t('description3')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="carousel-item cursor-pointer relative rounded-box bg-[#1e1e1e] overflow-hidden">
                    <div className="relative w-full">
                        <Image
                            src="/images/mentorias.jpg"
                            alt={t('itemTitle4')}
                            width={380}
                            height={250}
                            className="rounded-t-box w-full object-cover"
                        />
                        <div className="p-4">
                            <h2 className="text-[#ffc451] text-xl font-medium mb-2">{t('itemTitle4')}</h2>
                            <p className="text-white">
                                {t('description4')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Carousel;