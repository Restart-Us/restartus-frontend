"use client";
import React from "react";
import Image from "next/image";
import { plus_jakarta_sans } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";
import Link from "next-intl/link";
import { IoClose } from "react-icons/io5";
import { handleLoginFlow } from "@/lib/utils";

const Header = () => {

    const [locale, t] = [useLocale(), useTranslations('header')];

    return (
        <>
            <header className="drawer absolute top-0 bg-[--restartus-bg-color]">
                <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
                <div className="drawer-content flex flex-col">
                    {/* Navbar */}
                    <div className="w-full navbar bg-[--restartus-bg-color]">
                        <div className="flex-none absolute left-0 hidden mr-[60px] lg:block">
                            <ul className="menu menu-horizontal text-gray-50">
                                {/* Navbar menu content here */}
                                <li><a href='https://restartus.org/cv-tools/'>{t('menu1')}</a></li>
                                <li><a href='#!'>{t('menu2')}</a></li>
                                <li><a href='https://restartus.org/shop/'>{t('menu3')}</a></li>
                            </ul>
                        </div>
                        <div className="flex-none lg:hidden relative">
                            <label htmlFor="my-drawer-3" aria-label="open sidebar" className="btn absolute left -top-[21px] btn-square btn-ghost">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 text-gray-100 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                            </label>
                        </div>
                        <div className='h-[40px] w-full flex-1 px-2 mx-2 flex justify-center items-center'>
                            <span className='md:hidden'><img className='w-[170px]' src='./assets/logo.svg' /></span>
                        </div>
                        <div className="flex items-center absolute right-2 md:right-4 md:min-w-[150px] justify-end">
                            {locale === 'en' && <Link href="/" locale="pt" className="md:inline-flex hidden h-10 w-1/2 py-0.5">
                                <Image src="/assets/artPortugal.webp" alt="Portugal" className="border border-solid border-[#fff] height-[auto] w-[9vw] md:w-auto sm:h-[37px] max-h-[37px] " width={50} height={34} />
                            </Link>}
                            <button onClick={() => handleLoginFlow("#login")} className="btn-cta-login text-black top-[14px] bg-[#FFCA2C]">{t('button1')}</button>
                        </div>

                    </div>
                </div>
                <div className="drawer-side z-50">
                    <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
                    <ul className="menu p-4 w-80 min-h-full text-gray-50 bg-[--restartus-bg-color]">
                        {/* Sidebar content here */}
                        <li className="flex mb-4 flex-row items-center">
                            {locale === 'en' && <Link href="/" locale="pt" className="inline-flex h-10 w-1/2 py-0.5">
                                <Image src="/assets/artPortugal.webp" alt="Portugal" className="border border-solid border-[#fff] height-[auto] w-[9vw] md:w-auto sm:h-[37px] max-h-[37px] " width={50} height={34} />
                            </Link>}
                            <label htmlFor="my-drawer-3" className={`py-0.5 h-10 pr-2 min-h-0 btn btn-ghost justify-end ${locale === 'en' ? "w-1/2" : "w-full"}  inline-flex`}>
                                <IoClose color='#e1e1e1' size={25} />
                            </label>
                        </li>
                        <li className='text-2xl'><a href='https://restartus.org/cv-tools/'>{t('menu1')}</a></li>
                        <li className='text-2xl'><a href='#!'>{t('menu2')}</a></li>
                        <li className='text-2xl'><a href='https://restartus.org/shop/'>{t('menu3')}</a></li>
                    </ul>
                </div>
            </header>
        </>
    );
};

export default Header;
