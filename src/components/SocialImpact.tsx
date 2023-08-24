"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { plus_jakarta_sans } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";


const SocialImpact = () => {

    const [locale, t] = [useLocale(), useTranslations('SocialImpactSection')];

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
            <section ref={imageRef} className="bg-[#000000] relative w-full overflow-hidden min-h-full h-auto bg-[center_center] bg-no-repeat bg-cover px-5 py-0 tfw before:bg-transparent before:bg-[linear-gradient(180deg,#040404_0%,#F2295B00_12%)] before:content-[''] before:block before:absolute before:w-full before:h-full content-[''] before:opacity-100 before:bg-transparent before:w-[max(100%)] before:h-[max(100%)] before:border-0 before:left-0 before:top-0">
                <div className="md:relative max-w-[1140px] overflow-initial justify-center basis-auto grow shrink self-auto flex-col-reverse md:flex-row  py-[50px] md:py-20  gap-5 w-full max-w-[Min(100%,1140px_)] h-full flex mx-auto my-0">


                    <div className="md:relative flex  justify-start flex-col flex-nowrap flex-col basis-auto grow-0 shrink flex-initial  md:max-w-[560px] w-full p-[10px]">
                        <div className="z-[2]">
                            <Image src={locale === 'en' ? '/assets/artSocialImpacttestimonialsEn.webp' : '/assets/artSocialImpacttestimonials.webp'} className={`${isVisible ? 'active' : ''} m-auto w-full animated slideInLeft`} width="570" height="816" alt="" />
                        </div>
                    </div>

                    <div className={`${isVisible ? 'active' : ''} self-center animated slideInUp flex justify-start flex-col flex-nowrap flex-col  grow-0 shrink flex-initial md:max-w-[560px] w-full p-[10px] flex justify-center z-[2] flex-col grow-0 shrink gap-5 `}>

                        <h3 className={`${plus_jakarta_sans.className} text-xs  md:text-sm md:font-medium tracking-[2px] text-[color:var(--color-primary)]`}>{t('subtitle')}</h3>
                        <h2 className={`${plus_jakarta_sans.className} text-[#FFFFFF] text-[25px] leading-[1.2em] md:text-[32px]  font-semibold md:leading-[38px]  md:max-w-[432px]`} dangerouslySetInnerHTML={{ __html: t('title') }} />
                        <p className={`${plus_jakarta_sans.className} text-base leading-[1.6em] font-normal text-[#AAADB3] md:leading-7 md:text-xl md:max-w-[432px]`}>{t('description1')}</p>

                    </div>
                </div>
            </section>
        </>
    );
};

export default SocialImpact;
