import { useLocale, useTranslations } from "next-intl";
import React from "react";

const Carousel = () => {
    const [locale, t] = [useLocale(), useTranslations('carouselSection')];

    return (
        <div className='w-full my-4 max-w-[1650px] mx-auto'>
            <h2 className='font-normal text-[1.1rem] leading-6 md:pl-7 text-gray-200 mb px-5'>{t('title')}</h2>
            <div className="carousel carousel-center w-full p-4 mx-auto md:pl-7 space-x-4  rounded-box">
                <div className="carousel-item cursor-pointer">
                    <img src="/images/renda-extra.jpg" className="rounded-box object-cover" />
                    <div>
                        <h2>{t('itemTitle2')}</h2>
                        <p>
                            {t('description2')}
                        </p>
                    </div>
                </div>
                <div className="carousel-item cursor-pointer">
                    <img src="/images/curriculos.jpg" className="rounded-box object-cover" />
                    <div>
                        <h2>{t('itemTitle1')}</h2>
                        <p>
                            {t('description1')}
                        </p>
                    </div>
                </div>

                <div className="carousel-item cursor-pointer">
                    <img src="/images/certificados.jpg" className="rounded-box object-cover" />
                    <div>
                        <h2>{t('itemTitle3')}</h2>
                        <p>
                            {t('description3')}
                        </p>
                    </div>
                </div>
                <div className="carousel-item cursor-pointer">
                    <img src="/images/mentorias.jpg" className="rounded-box object-cover" />
                    <div>
                        <h2>{t('itemTitle4')}</h2>
                        <p>
                            {t('description4')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Carousel;