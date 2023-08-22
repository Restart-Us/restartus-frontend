"use client";
import React from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next-intl/link";


const Switch = () => {

    const locale = useLocale();

    return (
        <>
            <div className="w-full text-[#fff] text-center bg-[#000] py-3">

                <h1>{locale}</h1>

                {locale === 'en' ?  <Link href="/" locale="pt">
                    Switch to Portuguese
                </Link> : <Link href="/" locale="en">
                    Switch to English
                </Link> }
              
      
            </div>
        </>
    );
};

export default Switch;