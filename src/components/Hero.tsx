"use client";
import React, { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { handleLoginFlow } from "@/lib/utils";
import Carousel from "./Carousel";
import SearchForm from "./SearchForm";
import Image from 'next/image';

const Hero = () => {
    const [locale, t] = [useLocale(), useTranslations('heroSection')];

    useEffect(() => {
        if (window.location.href.includes('login')) {
            handleLoginFlow();
        }
    }, []);

    return (
        <div className="bg-[#000000]">
            <div className="h-[79.8vh] md:min-h-[88vh] bg-[--restartus-bg-color] justify-center items-center flex flex-col w-full px-5">
                <div className='flex md:relative flex-col w-full max-w-[850px]'>
                    <span className='md:flex hidden mb-10 absolute -top-[100px] justify-center align-top w-full'>
                        <Image
                            src='/assets/logo.svg'
                            alt='Logo'
                            width={290}
                            height={87}
                            className='w-[290px]'
                            priority
                        />
                    </span>
                    <h1 className='text-[1.85rem] leading-9 md:text-4xl mb-4 w-full text-gray-200 text-center font-semibold'>{t('title')}</h1>
                    <p className='text-base mb-12 lg:text-xl w-full text-gray-200 text-center font-normal'>{t('subtitle')}</p>

                    <SearchForm />
                </div>
            </div>
            <Carousel />
            <dialog id="login-modal" className="modal sm:flex sm:items-center sm:justify-center">
                <div className="modal-box border-2 border-[#3a3a3a] absolute sm:bottom-auto p-0 w-full sm:p-4 bg-[#000000] bottom-1">
                    <h3 className="font-bold text-lg"></h3>
                    <p className="py-4 text-[1.125rem] leading-7 px-8 pt-4 text-center text-white">{t('modalTitle')}</p>
                    <div className="modal-action flex flex-col gap-3 px-1">
                        <a href='https://restartus.org/restartus_login' className='btn bg-[#f2f2f2] text-[#1f2937] btn-cta-login border !text-base !m-0'>{t('button1')}</a>
                        <a href='https://restartus.org/restartus-signup.php' className='btn gtm-signup-btn text-[#1f2937] btn-cta-login !text-base !m-0 border-transparent bg-[#FFCA2C]'>{t('button2')}</a>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default Hero;
