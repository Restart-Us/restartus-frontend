"use client";
import React from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next-intl/link";


const Switch = () => {

    const locale = useLocale();

    return (
        <>
            <div>

                <h1>{locale}</h1>
                <Link href="/" locale="pt">
                    Switch to Portuguese
                </Link>
                <br />
                <Link href="/" locale="en">
                    Switch to English
                </Link>
            </div>
        </>
    );
};

export default Switch;