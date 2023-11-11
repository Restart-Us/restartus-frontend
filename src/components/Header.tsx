"use client";
import React from "react";
import Image from "next/image";
import { plus_jakarta_sans } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";
import Link from "next-intl/link";

const Header = () => {

    const [locale, t] = [useLocale(), useTranslations('header')];

    return (
        <>
            <header className="relative w-full mb-[-85px] z-[2] mt-0 px-2.5 md:mt-2.5 md:px-5 py-0">
                <div className="relative max-w-[1140px] mx-auto text-[#fff] flex relative justify-between md:min-h-[71px] min-h-[53px] items-center">

                    <div>
                        <h1 className="cursor-pointer">
                            <Image src="/assets/artLogoRestartUs.svg" alt="RestartUs" className="w-[28vw] md:max-[218px] md:max-w-[218px]" width={218} height={38}></Image>
                        </h1>
                    </div>

                    <div className="flex items-center">
                        { locale === 'en' && <Link href="/" locale="pt" className="md:mr-[20px] mr-[10px]">
                            <Image src="/assets/artPortugal.webp" alt="Portugal" className="border border-solid border-[#fff] height-[auto] w-[9vw] md:w-auto sm:h-[37px] max-h-[37px] w-auto"  width={50} height={34} />
                        </Link> }
                        <a href="https://restartus.org/restartus-signup.php" className={`${plus_jakarta_sans.className} fill-[#F4B457] font-semibold hover:text-[#000] hover:bg-[#fff] text-[3vw] px-[5px] py-2.5 hover:border-white border border-solid mr-[10px] text-[#F4B457] bg-[#00000000] md:text-[15px] inline-block leading-none text-center transition-all duration-[0.3s] shadow-none no-underline md:px-5 md:py-2.5 rounded-[4px_4px_4px_4px] border-solid border-[1px_1px_1px_1px] min-w-max`} aria-label={t('button')}>{t('button1')}</a>
                        <a href="https://restartus.org/restartus_login/" target="_blank" className={`${plus_jakarta_sans.className} fill-black hover:text-[#000] font-semibold hover:bg-[#fff] hover:border-white text-[#000] bg-[#F4B457] border shadow-none no-underline text-center transition-all duration-[0.3s] text-[3vw] px-[5px] py-2.5 md:text-[15px] inline-block leading-none md:px-5 md:py-2.5 rounded-[4px_4px_4px_4px] border-solid border-[1px_1px_1px_1px] min-w-max`} aria-label={t('button2')}>{t('button2')}</a>
                    </div>
                    
                </div>
            </header>
        </>
    );
};

export default Header;