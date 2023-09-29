"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { plus_jakarta_sans } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";


const EconomyShop = () => {

    const [locale, t] = [useLocale(), useTranslations('EconomyShopSection')];

    const imageRef = useRef<any>(null);
    const [isVisible, setIsVisible] = useState(false);


    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (isVisible) return;
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.5, // Change this threshold as needed
            }
        );

        if (imageRef.current) {
            observer.observe(imageRef.current);
        }

        return () => {
            if (imageRef.current) {
                observer.unobserve(imageRef.current);
            }
        };
    });


    return (
        <>
            <section ref={imageRef} className="bg-[#000000] relative w-full overflow-hidden min-h-full h-auto bg-[center_center] bg-no-repeat bg-cover px-5 py-0 tfw before:bg-transparent before:block before:absolute before:w-full before:h-full content-[''] before:opacity-100 before:bg-transparent before:w-[max(100%)] before:h-[max(100%)] before:border-0 before:left-0 before:top-0">
                <div className="md:relative max-w-[1140px] overflow-initial justify-center basis-auto grow shrink self-auto flex-col md:flex-row   py-[50px] md:py-20  gap-5 w-full max-w-[Min(100%,1140px_)] h-full flex mx-auto my-0">
                    <div className={`${isVisible ? 'active' : ''} animated slideInUp flex justify-start flex-col flex-nowrap flex-col basis-auto grow-0 shrink flex-initial md:max-w-[560px] w-full p-[10px] flex justify-center z-[2] flex-col basis-auto grow-0 shrink gap-5 self-baseline`}>

                        <h3 className={`${plus_jakarta_sans.className} text-xs  md:text-sm md:font-medium tracking-[2px] text-[color:var(--color-primary)]`}>{t('subtitle')}</h3>
                        <h2 className={`${plus_jakarta_sans.className} text-[#FFFFFF] text-[25px] leading-[1.2em] md:text-[32px]  font-semibold md:leading-[38px]  md:max-w-[463px]`} dangerouslySetInnerHTML={{ __html: t('title') }} />
                        <p className={`${plus_jakarta_sans.className} text-base leading-[1.6em] font-normal text-[#AAADB3] md:leading-7 md:text-xl md:max-w-[490px]`}>{t('description1')}</p>

                        <div className="w-full justify-left mt-[15px] flex">
                            <button onClick={() => window.open('https://shop.restartus.org/', '_blank')} aria-label={t('button')} className={`${plus_jakarta_sans.className} hover:text-[#fff] hover:bg-[color:var(--e-global-color-secondary_)] font-semibold fill-black text-[#000000] bg-[#F4B457] w-auto shadow-none no-underline text-[15px] text-center transition-all duration-[0.3s] inline-block leading-none box-border px-6 py-3 rounded-[3px]`}>
                                {t('button')}
                            </button>
                        </div>
                    </div>

                    <div className="md:relative flex  justify-start flex-col flex-nowrap flex-col basis-auto grow-0 shrink flex-initial  md:max-w-[560px] w-full p-[10px]">
                        <div className="z-[2] flex justify-end">
                            <Image src={locale === 'en' ? '/assets/artEconomyShopCoinEn.webp' : '/assets/artEconomyShopCoin.webp'} className={`${isVisible ? 'active' : ''} m-auto md:m-[0] w-full animated md:max-w-[70%] slideInRight`} width="540" height="496" alt="" />
                        </div>

                        <div className={`left-[-21px] max-w-full  absolute mb-0 top-0 z-[1]`}>
                            <div className={`light-economy-shop w-full`}>

                                <Image src={'/assets/artEconomyShopLight.svg'} className="max-w-full align-middle inline-block shadow-none pt-[330px] sm:pt-[250px] md:pt-[30px] rounded-none border-[none]" width="1147" height="1058" alt="" />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default EconomyShop;
