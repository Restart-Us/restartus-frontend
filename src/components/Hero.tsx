"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { plus_jakarta_sans } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";
import { createContact } from "@/services/contactService";
import { useRouter } from 'next/navigation'
import { IoClose, IoSearch, IoSend } from "react-icons/io5";
import { handleLoginFlow } from "@/lib/utils";
import Carousel from "./Carousel";

const Hero = () => {
    const router = useRouter()
    const [locale, t] = [useLocale(), useTranslations('heroSection')];

    const [inputValue, setInputValue] = useState('');
    const [placeholder, setPlaceholder] = useState('');
    const [updateCount, setUpdateCount] = useState(0);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const dynamicPlaceHolder = (PlaceHolders: string[]) => {
        setInterval(() => {
            setUpdateCount((prevCount) => {
                const newPlaceholder = PlaceHolders[prevCount];
                setPlaceholder(newPlaceholder);
                return (prevCount + 1) % PlaceHolders.length;
            });
        }, 1600);
    };

    useEffect(() => {
        dynamicPlaceHolder(['Cozinheira', 'Programador', 'Assistente de Marketing', 'Professor', 'Enfermeira', 'Contabilista', 'Engenheiro Civil', 'Motorista', 'Arquiteto', 'Técnico de Informática', 'Vendedora', 'Mecânico', 'Eletricista', 'Advogado', 'Rececionista']);
    }, []);

    useEffect(() => {
        if (window.location.href.includes('login')) {
            handleLoginFlow();
        }
    }, []);

    return (
        <div className="bg-[#000000]">
            <div className="h-[81vh] md:min-h-[88vh] bg-[--restartus-bg-color] justify-center items-center flex flex-col w-full px-5">
                <div className='flex md:relative flex-col w-full max-w-[700px]'>
                    <span className='md:flex hidden mb-10 absolute -top-[100px] justify-center align-top w-full'><img className='w-[290px]' src='./assets/logo.svg' /></span>

                    <h1 className='text-[2rem] leading-9 md:text-4xl mb-12 w-full text-gray-200 text-center flex justify-center font-normal'>{t('title')}</h1>
                    <form onSubmit={locale !== 'pt' ? (e) => { e.preventDefault() } : undefined} method='get' target='_blank' action='https://job-search.restartus.org/' className="relative flex w-full flex-col max-w-[920px] mx-auto">
                        <label
                            htmlFor="inputField"
                            className={`absolute top-[48%] left-2.5 transform -translate-y-1/2 px-9 py-0.5 text-[1.125rem] leading-6 text-[#4e4e51] w-[calc(100%-18px)] text-left overflow-hidden overflow-ellipsis whitespace-nowrap pointer-events-none z-0 ${inputValue ? 'hidden' : ''
                                }`}
                        >
                            <span className="relative -animate-placeholderAnimation">{t('inputPlaceholder') ?? placeholder}</span>
                        </label>
                        <input
                            type="text"
                            id="inputField"
                            className="text-[1.237rem] leading-7  focus-visible:ring-1 ring-offset-[0.265625rem] ring-[#ffc107] bg-[#F1F1F1] text-left text-gray-800 mx-auto px-11 h-[55px] rounded-[100px]  w-full border border-gray-300 cursor-text outline-none"
                            value={inputValue}
                            name='q'
                            required
                            onChange={handleInputChange}
                        />
                        <span className='absolute top-0 flex items-center justify-center left-2.5 h-full'>
                            <IoSearch className='text-[#33363A]/60' size={"30"} />
                        </span>
                        <button className={`absolute top-0 flex items-center justify-center right-2.5 h-full ${locale === 'pt' && 'submit'}`}>
                            <IoSend className="text-[#33363A]" size={"30"} />
                        </button>
                    </form>
                </div>
            </div>
            <Carousel />
            <dialog id="login-modal" className="modal sm:flex sm:items-center sm:justify-center">
                <div className="modal-box absolute sm:bottom-auto p-0 w-full sm:p-4 bg-[#000000] bottom-1">
                    <h3 className="font-bold text-lg"></h3>
                    <p className="py-4 text-[1.125rem] leading-7 px-4 pt-4 text-center text-white">{t('modalTitle')}</p>
                    <div className="modal-action flex flex-col gap-3 px-1">
                        <a href='https://restartus.org/restartus_login' className='btn btn-cta-login border !text-base !m-0'>{t('button1')}</a>
                        <a href='https://restartus.org/restartus-signup.php' className='btn gtm-signup-btn btn-cta-login !text-base !m-0 border-transparent bg-[#FFCA2C]'>{t('button2')}</a>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default Hero;
