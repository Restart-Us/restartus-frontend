"use client";
import React, { useState } from "react";
import Image from "next/image";
import { plus_jakarta_sans } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";
import { createContact } from "@/services/contactService";
import { useRouter } from 'next/navigation'
import { fetchToLogger } from "@/lib/api-signup";


const Hero = () => {
    const router = useRouter()
    const [locale, t] = [useLocale(), useTranslations('heroSection')];

    const [email, setEmail] = useState('');

    const handleEmailChange = (event: any) => {
        setEmail(event.target.value);
    };

    const handleSubmit = async (event: any) => {
        event.preventDefault();
        let userEmail = event.target.querySelector("input[type=email]").value;

        try {
            const result = await createContact(userEmail, locale);
        } catch (error) {
            console.log('error in brevo')
            console.log(error)
        }

        try {
            const encodedEmail = encodeURIComponent(userEmail);
            await fetchToLogger({ data: { email: email } })
            if (locale == "en") return;


            window.open(`/signup?email=${encodedEmail}`, '_self')
        } catch (error) {
            console.log('error in brevo')
            console.log(error)
        }






    };

    return (
        <>
            <section className="bg-[url(/assets/artHomeHeroMobile.webp)] md:bg-[url(/assets/artHomeHero.webp)] heroMobileLayer relative w-full min-h-full h-auto md:h-[900px] bg-[center_center] bg-no-repeat bg-cover px-5 py-0 before-hero">
                <div className="relative max-w-[1140px] my-0 mx-auto pt-[120px] md:pt-[170px] pb-[50px] md:pb-[100px] px-0 flex-col items-center md:items-start text-center flex flex-wrap md:flex-row flex-column sm:justify-between">
                    <div className="sm:max-w-[565px] px-2.5 py-0 md:max-w-[50%]">

                        <h1 className={`${plus_jakarta_sans.className}  text-[26px] md:text-left md:text-[36px] lg:text-[52px] text-[#fff] leading-[1.1em] font-semibold`}> {t('title')}</h1>
                        <p className={`${plus_jakarta_sans.className} font-normal md:text-left text-[#fff] text-[18px] md:text-[26px] md:pt-[20px] pt-[10px] `}> {t('description1')}</p>
                        <p className={`${plus_jakarta_sans.className} text-center md:text-left text-[#fff] text-[18px] md:text-xl pt-3.5 pb-0 px-0 md:pt-[20px] md:pb-[20px] leading-[1em] w-full max-w-full`}>{t('description2')}</p>

                        <form action="" method="post" onSubmit={handleSubmit} className="w-full h-[46px] bg-[#ffffff] mt-[25px] md:mt-5 rounded-[5px] flex bg-white">
                            <input type="email" value={email}
                                onChange={handleEmailChange} required placeholder={t('description3')} className="w-full h-[46px] outline-none w-[calc(100%_-_34px)] p-4 rounded-[5px] text-[#000000]" />
                            <button className="transition-transform duration-[0.3s] ease-[ease] hover:translate-x-[3px] min-w-[36px]" title="" aria-label="signup">
                                <Image src={'/assets/icoArrowEmail.svg'} className="ml-[5px] mr-[3px] my-0" width="18" height="18" alt="" />
                            </button>
                        </form>
                    </div>

                    <div className="md:w-6/12 w-full justify-center flex md:justify-end md:max-w-[50%] bg-[url(/assets/artHeroPhoneLayer.svg)] bg-[center_center] bg-no-repeat bg-contain mt-[25px] md:mt-[0px]">
                        <Image src={locale === 'en' ? '/assets/artHeroPhoneEn.webp' : '/assets/artHeroPhone.webp'} className="md:mr-[45px] w-4/5 md:max-w-[300px]" width="300" height="629" alt="" />
                    </div>
                </div>
            </section>


        </>
    );
};

export default Hero;
