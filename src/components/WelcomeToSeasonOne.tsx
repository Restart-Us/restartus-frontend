"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { plus_jakarta_sans, inter } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";
import { useInView } from 'react-intersection-observer';
import ModalYoutube from "./ModalYoutube";

const WelcomeToSeasonOne = () => {

    const [locale, t] = [useLocale(), useTranslations('WelcomeToSeasonOne')];

    const [count, setCount] = useState(9);
    const [price, setPrice] = useState<string>();
    const [point, setPoint] = useState<string>();
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [ref, inView] = useInView({ threshold: 0 });


    const getPrice = async () => {
        const response = await fetch('https://api-coin.restartus.org/v1/token_price', {
            next: { revalidate: 10 },
        });
        const data: any = await response.json()
        setPrice(data.USD_PRICE)
    }

    const getPointsFromHTML = (html: any) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const pointsElement = doc.querySelector('.gamipress-user-points-amount');
        if (pointsElement) {
            const pointsValue = pointsElement.textContent;
            // console.log('Pontos:', pointsValue);
            return pointsValue;
        } else {
            console.log('Elemento de pontos não encontrado.');
        }
    };

    const getPoint = async () => {

        try {
            const response = await fetch('/api/points', {
                next: { revalidate: 10 },
            });
            const html = await response.json();
            const value = getPointsFromHTML(html.content);
            setPoint(value?.toString())
        } catch (error) {
            console.error('Erro ao obter os pontos:', error);
        }
    }

    const decrementCount = useCallback(() => {
        setCount(c => c === 1 ? 9 : c - 1)

    }, []);

    useEffect(() => {
        const interval: any = setInterval(() => {
            getPrice()
            getPoint()
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const interval: any = inView && setInterval(decrementCount, 1000);
        return () => clearInterval(interval);
    }, [decrementCount, inView]);

    useEffect(() => {
        getPrice()
        getPoint()
    }, []);


    return (
        <>
            <section className="bg-[#000000] relative w-full overflow-hidden min-h-full h-auto bg-[center_center] bg-no-repeat bg-cover px-5 py-0 tfw before:bg-transparent before:block before:absolute before:w-full before:h-full content-[''] before:opacity-100 before:bg-transparent before:w-[max(100%)] before:h-[max(100%)] before:border-0 before:left-0 before:top-0">
                <div ref={ref} className="md:relative flex-col-reverse  md:flex-column max-w-[1140px] overflow-initial justify-center basis-auto grow shrink self-auto flex-col md:flex-row  py-[50px] pt-[30px] md:py-20  gap-5 w-full max-w-[Min(100%,1140px_)] h-full flex mx-auto my-0">

                    <div className={`flex justify-start flex-col flex-nowrap flex-col basis-auto grow-0 shrink flex-initial md:max-w-[560px] w-full p-[10px] flex justify-center z-[2] flex-col basis-auto grow-0 shrink gap-5 self-baseline`}>

                        <h3 className={`${plus_jakarta_sans.className} text-xs  md:text-sm md:font-medium tracking-[2px] text-[color:var(--color-primary)]`}>{t('subtitle')}</h3>
                        <h2 className={`${plus_jakarta_sans.className} text-[#FFFFFF] text-[25px] leading-[1.2em] md:text-[32px]  font-semibold md:leading-[38px]  md:max-w-[432px]`} dangerouslySetInnerHTML={{ __html: t('title') }} />
                        <p className={`${plus_jakarta_sans.className} text-base leading-[1.6em] font-normal text-[#AAADB3] md:leading-7 md:text-xl md:max-w-[495px]`}>{t('description1')}</p>

                        <div className="w-full justify-left mt-[15px] flex">
                            <button aria-label={t('button')} onClick={() => setIsOpen(true)} className={`${plus_jakarta_sans.className} hover:text-[#fff] hover:bg-[color:var(--e-global-color-secondary_)] font-semibold fill-black text-[#000000] bg-[#F4B457] w-auto shadow-none no-underline text-[15px] text-center transition-all duration-[0.3s] inline-block leading-none box-border px-6 py-3 rounded-[3px]`}>
                                {t('button')}
                            </button>
                        </div>
                    </div>

                    <div className="md:relative pb-[20px] md:pb-[0px] md:flex justify-start flex-col flex-nowrap flex-col basis-auto grow-0 shrink flex-initial  md:max-w-[560px] w-full p-[10px]">
                        <div className="z-[2] block md:hidden">
                            <div className="w-auto h-[253px] bg-no-repeat bg-[center_center] bg-cover opacity-100 relative overflow-hidden left-0 top-0 1 z-[2]">
                                <div className="w-full h-[111px] bg-[rgba(28,30,31,1)] opacity-100 absolute overflow-hidden rounded-br-[14px] rounded-t-[14px] rounded-bl-[14px] left-0 top-[22px]">
                                    <div className="contador">
                                        <Image src="/assets/artWelcomeToSeasonCounter.gif" width="70" height="40" alt="" />
                                    </div>
                                </div>
                                <div className="w-full h-[111px] bg-[rgba(28,30,31,1)] opacity-100 absolute overflow-hidden rounded-br-[14px] rounded-t-[14px] rounded-bl-[14px] left-0 top-[142px]">
                                    <div className="contador">
                                        <Image src="/assets/artWelcomeToSeasonCounter.gif" width="70" height="40" alt="" />
                                    </div>
                                </div>
                                <span className={`${inter.className} w-[auto] text-[#fff] absolute text-[19px] font-bold opacity-100 text-left left-[18px] top-[35px]`}>{t('description5')}</span>
                                <span className={`${inter.className} w-[218px] text-[#fff] absolute text-[19px] font-bold opacity-100 text-left left-[19px] top-[155px]`}>{t('description3')}</span>
                                <span className={`${inter.className} w-[137px] text-[#fff] absolute text-xs opacity-100 text-left left-[20px] top-[61px]`}>{t('description6')}</span>
                                <span className={`${inter.className} w-[137px] text-[#fff] absolute  text-xs opacity-100 text-left left-[20px] top-[181px] `}>{t('description4')}</span>
                                <span className={`${inter.className} w-auto text-[rgba(244,180,88,1)] absolute text-[26px] opacity-100 text-left left-[17px] top-[90px] font-bold`}>US$ {price}</span>
                                <span className={`${inter.className} w-[82px] text-[rgba(244,180,88,1)] absolute text-[32px] opacity-100 text-left left-[22px] top-[200px] `}>
                                    <div className="">
                                        <div className="gamipress-points gamipress-user-points-rtc">
                                            <div className="gamipress-user-points-description">
                                                <span className={`${plus_jakarta_sans.className}  text-[26px] font-bold`}>{point}</span>
                                            </div>
                                        </div>
                                    </div>
                                </span>
                                <div className="v346_376"></div>
                            </div>
                            <p></p>
                        </div>


                        <div className="z-[2] hidden md:block">
                            <div className="elementor-widget-container">
                                <div className="v88_128">
                                    <div className="v12_60"></div>
                                    <div className="v12_61"></div>
                                    <div className="v2_24">
                                        <div className="w-[70px] absolute mix-blend-lighten right-[140px] top-4">
                                            <Image src="/assets/artWelcomeToSeasonCounter.gif" width="70" height="40" alt="" />
                                        </div>

                                    </div>
                                    <div className={`${inter.className} w-[210px] h-[101px] bg-black opacity-[0.6200000047683716] absolute overflow-hidden blur-[20px] rounded-br-[22px] rounded-t-[22px] rounded-bl-[22px] left-[277px] top-[78px]`}></div>
                                    <span className={`${inter.className} w-full text-[#fff] absolute text-[17px] opacity-100 text-left left-16 top-[118px] font-bold text-[19px]`}>{t('description3')}</span>
                                    <span className={`${inter.className} w-full text-[rgba(144,144,144,1)] absolute font-semibold text-[13px] opacity-100 text-left left-16 top-[140px]`}>{t('description4')}</span>
                                    <div className={`${inter.className} v2_31`}><div className="contador">
                                        <Image src="/assets/artWelcomeToSeasonCounter.gif" className="w-[70px] absolute mix-blend-lighten -right-2.5 top-2" width="70" height="40" alt="" />
                                    </div></div>
                                    <span className={`${inter.className}  font-bold v3_47`}>{t('description5')}</span>
                                    <span className={`${inter.className}  v3_49`}>{t('description6')}</span>
                                    <span className={`${inter.className}  v3_48`}>US$
                                        <span id="showtime">{price}</span>
                                    </span>
                                    <span className="w-auto text-[rgba(244,180,88,1)] absolute text-[26px] opacity-100 text-left left-[65px] top-[154px]">
                                        <div className="gamipress-user-points gamipress-is-current-user gamipress-columns-1 gamipress-layout-left gamipress-align-none">
                                            <div className="gamipress-points gamipress-user-points-rtc">
                                                <div className="gamipress-user-points-description">
                                                    <span className="text-[26px]">{point}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </span>
                                    <div className="coin1"></div>
                                </div>
                                <p></p>
                            </div>
                        </div>

                        <div className={`left-[-21px] max-w-full  absolute mb-0 top-0 z-[1]`}>
                            <div className={`light-the-future-of-work w-full`}>
                                <Image src={'/assets/artWelcomeToSeasonOneLight.svg'} className="max-w-full align-middle inline-block shadow-none pt-[0px] md:pt-[0px] rounded-none border-[none]" width="1147" height="1058" alt="" />
                            </div>
                        </div>

                    </div>
                </div>

                <div className="pb-[80px]">
                    <h6 className={`text-center text-[#AAADB3] text-sm font-semibold tracking-[3.1px] md:pt-[70px] pb-[30px] px-0`}>{t('description2')}</h6>

                    <ul className="flex-col md:flex-row items-center gap-10 md:gap-0 flex justify-center">
                        <li className="md:mr-[40px]">
                            <Image className="w-[130px] max-w-[130%]" src="/assets/artWelcomeToSeasonOnePolygon.svg" alt="" width="185" height="40"></Image>
                        </li>

                        <li className="md:mr-[25px]">
                            <Image className="w-[200px] max-w-[200px]" src="/assets/artWelcomeToSeasonOneEthereum.svg" alt="" width="228" height="44" ></Image>
                        </li>

                        <li>
                            <p className={`${plus_jakarta_sans.className} text-[#AAADB3] text-base md:text-xl font-bold`}>More coming</p>
                        </li>
                    </ul>

                </div>

                {/* {isOpen && <ModalYoutube isOpen={setIsOpen} />} */}
            </section>
        </>
    );
};

export default WelcomeToSeasonOne;
