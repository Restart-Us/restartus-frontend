"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { plus_jakarta_sans } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";


const InclusiveEconomy = () => {

    const [locale, t] = [useLocale(), useTranslations('SocialImpactSection')];

    const imageRef = useRef<any>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [slide, setSlide] = useState(2);
    const slideMobRef = useRef<any>(null);
    const [slideMob, setSlideMob] = useState(0);
    const [autoplay, setAutoplay] = useState(true); // Estado para controlar autoplay





    const slider = [
        {
            ul: "ease-[ease-in-out] h-[388px] translate-x-[92.5px] origin-[50%_50%]  block whitespace-nowrap list-none relative m-0 p-0",
            li1: "cursor-pointer inline-block whitespace-normal align-bottom mr-[-180px] sticky relative z-[100]",
            li2: "cursor-pointer inline-block whitespace-normal align-bottom mr-[-180px] z-[90] relative opacity-50",
            li3: "cursor-pointer inline-block whitespace-normal align-bottom mr-[-180px]",
            div1: "",
            div2: "scale-75",
            div3: "scale-75",
        },
        {
            ul: "ease-[ease-in-out] h-[388px] origin-[50%_50%] block whitespace-nowrap list-none relative m-0 p-0",
            li1: "cursor-pointer inline-block whitespace-normal align-bottom mr-[-180px]",
            li2: "cursor-pointer inline-block whitespace-normal align-bottom  translate-x-[-27.8906px] ease-[ease-in-out] mr-[-180px] sticky relative z-[100]",
            li3: "cursor-pointer inline-block whitespace-normal align-bottom mr-[-180px]",
            div1: "scale-75",
            div2: "",
            div3: "scale-75",
        },
        {
            ul: "ease-[ease-in-out] h-[388px] origin-[50%_50%] block whitespace-nowrap list-none relative m-0 p-0",
            li1: "cursor-pointer inline-block whitespace-normal align-bottom mr-[-180px]  translate-x-[-140px]",
            li3: "cursor-pointer inline-block whitespace-normal align-bottom  translate-x-[-148.281px] ease-[ease-in-out]  mr-[-180px] sticky relative z-[100]",
            li2: "cursor-pointer inline-block whitespace-normal align-bottom mr-[-180px] opacity-50 translate-x-[-140px]",
            div1: "scale-75",
            div2: "scale-75",
            div3: "",
        },
    ]



    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (isVisible) return;
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.5,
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

    useEffect(() => {
        const interval = setInterval(() => {
            if (autoplay) {
                setSlide((prev) => (prev === 2 ? 0 : prev + 1));
                setSlideMob((prev) => (prev === 2 ? 0 : prev + 1));
            }




            slideMobRef.current.style.transform = `transform: translateX(-${slideMobRef.current.offsetWidth * (slideMob + 1)}px);`

            console.log(`translate3d(-${slideMobRef.current.offsetWidth * (slideMob + 1)}px, 0px, 0px);`)
            console.log(slideMobRef.current.offsetWidth)
        }, 3000); // Autoplay a cada 2 segundos

        return () => {
            clearInterval(interval);
        };
    }, [autoplay]);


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


    if (locale === "en") {
        return <></>
    }


    return (
        <>
            <section ref={imageRef} className="bg-[#000000] relative w-full overflow-hidden min-h-full h-auto bg-[center_center] bg-no-repeat bg-cover px-5 py-0 tfw before:bg-transparent before:bg-[linear-gradient(180deg,#040404_0%,#F2295B00_12%)] before:content-[''] before:block before:absolute before:w-full before:h-full content-[''] before:opacity-100 before:bg-transparent before:w-[max(100%)] before:h-[max(100%)] before:border-0 before:left-0 before:top-0">
                <div className="md:relative max-w-[1140px] overflow-initial justify-center basis-auto grow shrink self-auto flex-col-reverse md:flex-row  pt-20  gap-5 w-full max-w-[Min(100%,1140px_)] h-full flex mx-auto my-0">

                    <div className="md:relative flex  justify-start flex-col flex-nowrap flex-col basis-auto grow-0 shrink flex-initial  md:max-w-[560px] w-full p-[10px]">
                        <div className="z-[2]">
                            <div className="hidden md:block overflow-x-hidden overflow-y-visible relative">
                                <ul className={`${isVisible ? 'active' : ''} animated slideInLeft ${slider[slide].ul} transition-all duration-[400ms]`} onMouseEnter={() => setAutoplay(false)}
                                    onMouseLeave={() => setAutoplay(true)}
                                >
                                    <li className={`${slider[slide].li1} transition-all duration-[400ms]  ease-[ease-in-out]`} onClick={() => setSlide(0)}>
                                        <div className={slider[slide].div1}>
                                            <img decoding="async" src="/assets/joanaAlmeida.webp" alt="" />

                                        </div>
                                    </li>
                                    <li className={`${slider[slide].li2}  transition-all duration-[400ms] ease-[ease-in-out]`} onClick={() => setSlide(1)}>
                                        <div className={slider[slide].div2}>
                                            <img decoding="async" src="/assets/AliceVeiga.webp" alt="" />

                                        </div>
                                    </li>
                                    <li className={`${slider[slide].li3}  transition-all duration-[400ms] ease-[ease-in-out]`} onClick={() => setSlide(2)}>
                                        <div className={slider[slide].div3}>
                                            <img decoding="async" src="/assets/CarlosAntunes.webp" alt="" />
                                        </div>
                                    </li>
                                </ul>
                            </div>


                            <div className={`${isVisible ? 'active' : ''} animated slideInLeft block md:hidden static overflow-hidden z-[1] mx-auto`}>
                                <ul ref={slideMobRef} onMouseEnter={() => setAutoplay(false)}
                                    onMouseLeave={() => setAutoplay(true)} style={{ transform: `translateX(-${slideMobRef?.current?.offsetWidth * (slideMob)}px)` }} className={`relative w-full h-full z-[1] flex transition-transform box-content duration-500`}
                                >
                                    <li className={`itemMobileCarrosel`}>
                                        <div className="shrink-0 w-full h-full relative flex w-auto justify-center">
                                            <img decoding="async" className="text-center shrink-0 h-full relative" src="/assets/joanaAlmeida.webp" alt="" />

                                        </div>
                                    </li>
                                    <li className={`itemMobileCarrosel`}>
                                        <div className="shrink-0 w-full h-full relative flex w-auto justify-center">
                                            <img decoding="async" className="text-center shrink-0 h-full relative" src="/assets/AliceVeiga.webp" alt="" />

                                        </div>
                                    </li>

                                    <li className={`itemMobileCarrosel`}>
                                        <div className="shrink-0 w-full h-full relative flex w-auto justify-center">
                                            <img decoding="async" className="text-center shrink-0 h-full relative" src="/assets/CarlosAntunes.webp" alt="" />

                                        </div>
                                    </li>

                                </ul>
                            </div>



                        </div>
                    </div>

                    <div className={`${isVisible ? 'active' : ''} self-center animated slideInUp flex justify-start flex-col flex-nowrap flex-col  grow-0 shrink flex-initial md:max-w-[560px] w-full p-[10px] flex justify-center z-[2] flex-col grow-0 shrink gap-5 `}>

                        <h3 className={`${plus_jakarta_sans.className} text-xs  md:text-sm md:font-medium tracking-[2px] text-[color:var(--color-primary)]`}>ECONOMIA INCLUSIVA</h3>
                        <h2 className={`${plus_jakarta_sans.className} text-[#FFFFFF] text-[25px] leading-[1.2em] md:text-[32px]  font-semibold md:leading-[38px]  md:max-w-[432px]`} dangerouslySetInnerHTML={{ __html: 'O seu futuro, à sua maneira.' }} />
                        <p className={`${plus_jakarta_sans.className} text-base leading-[1.6em] font-normal text-[#AAADB3] md:leading-7 md:text-xl md:max-w-[432px]`}>Membros têm acesso exclusivo e gratuito aos melhores vídeos selecionados por especialistas, playlists, certificados e outras ferramentas de IA. As suas conquistas geram recompensas em nossa moeda $RTC! Sem rede social, sem perda de tempo.</p>

                    </div>
                </div>

                <div className="py-20">
                    <h6 className={`text-center text-[#AAADB3] text-sm font-semibold tracking-[3.1px] pb-[30px] px-0`}>ACEDA ONDE E QUANDO QUISER</h6>

                    <ul className="flex-col md:flex-row items-center gap-10 md:gap-0 flex justify-center">
                        <li className="md:mr-[40px]">
                            <Image className="w-[120px] h-15 object-scale-down  max-w-[100%]" src="/assets/artInclusiveEconomyIphone.svg" alt="" width="200" height="80"></Image>
                        </li>

                        <li className="md:mr-[40px]">
                            <Image className="w-[120px] h-15 object-scale-down  max-w-[100%]" src="/assets/artInclusiveEconomyAppleTv.svg" alt="" width="200" height="80" ></Image>
                        </li>


                        <li className="md:mr-[40px]">
                            <Image className="w-[120px] h-15 object-scale-down max-w-[100%]" src="/assets/artInclusiveEconomyChromeCast.svg" alt="" width="200" height="80" ></Image>
                        </li>


                        <li className="md:mr-[40px]">
                            <Image className="w-[120px] h-15 object-scale-down  max-w-[100%]" src="/assets/artInclusiveEconomyAndroid.svg" alt="" width="200" height="80" ></Image>
                        </li>

                        <li className="md:mr-[40px]">
                            <Image className="w-[120px] h-15 object-scale-down  max-w-[100%]" src="/assets/artInclusiveEconomySamsung.svg" alt="" width="200" height="80" ></Image>
                        </li>


                        <li className="md:mr-[40px]">
                            <Image className="w-[120px] h-15 object-scale-down  max-w-[100%]" src="/assets/artInclusiveEconomyXbox.svg" alt="" width="200" height="80"></Image>
                        </li>
                    </ul>

                </div>
            </section>


        </>
    );
};

export default InclusiveEconomy;
