"use client";
import React, { useState } from "react";
import Image from "next/image";
import { createContact } from "@/services/contactService";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

const ModalEmail = ({ isOpen, label }: any) => {

    const [t, locale,] = [useTranslations('ModalEmailSection'), useLocale()];
    const [email, setEmail] = useState('');
    const [showThanks, setShowTanks] = useState<boolean>(false);

    const handleEmailChange = (event: any) => {
        setEmail(event.target.value);
    };

    const handleSubmit = async (event: any) => {
        event.preventDefault();
        const result = await createContact(email, locale);
        const encodedEmail = encodeURIComponent(email);
        if (locale === "pt") {
            const link = `/signup?email=${encodedEmail}`;
            window.open(link, '_self')
        }
        else {
            setShowTanks(true);
        }
    };


    return (
        <>
            <section className="flex select-auto  z-[9999] justify-center items-center bg-[#B7B7B7CC] fixed h-full w-full left-0 pb-4 bottom-0">
                <span className="w-full h-full absolute" onClick={() => isOpen(false)}></span>
                <div style={{ pointerEvents: 'all' }} className="bg-[#212121]   z-[99999999] relative h-1/2 md:max-w-[640px] w-full text-center text-[#fff] p-5 md:w-4/5 shadow-[2px_8px_23px_3px_rgba(0,0,0,0.2)] overflow-visible max-w-full max-h-full rounded-none">
                    <h2 className="font-normal pb-[14px] pt-[50px] text-center text-2xl">{label ? label : t('title')}</h2>

                    {showThanks ?
                        <>
                            <p className="text-2xl text-[#F4B457]">{t('thanks')}</p>
                        </> :
                        <>
                            <p>{t('description')}</p>
                            <form onSubmit={handleSubmit} action="" method="post" className="w-full h-[46px] mt-5 rounded-[5px] flex bg-white">
                                <input type="email" required placeholder={t('placeholder')} value={email}
                                    onChange={handleEmailChange} className="h-[46px] text-[#000] outline-none w-[calc(100%_-_34px)] p-4 rounded-[5px]" />
                                <button className="transition-transform duration-[0.3s] ease-[ease] hover:translate-x-[3px] min-w-[36px]">
                                    <Image src={'/assets/icoArrowEmail.svg'} className="ml-[5px] mr-[3px] my-0" width="18" height="18" alt="" />
                                </button>
                            </form>
                        </>
                    }
                    {locale !== 'pt' &&
                        <p className="mt-6"><Link locale="pt" href="/pt">{
                            t.rich('description2', {
                                important: (chunks) => <b>{chunks}</b>
                            })}</Link>
                        </p>
                    }
                    <button role="button" aria-label="Close" className="absolute text-2xl font-bold right-5 top-5" onClick={() => isOpen(false)}>
                        X
                    </button>
                </div>
            </section>
        </>
    );
};

export default ModalEmail;
