"use client";

import { useLocale } from "next-intl";
import React, { useEffect, useState } from "react";
import ModalEmail from "./ModalEmail";
import { handleLoginFlow } from "@/lib/utils";

const ShowPopup = () => {
    const [locale] = [useLocale()];

    const [isOpen, setIsOpen] = useState<boolean>();

    useEffect(() => {
        const triggers = document.querySelectorAll('button:not(.submit), .carousel-item, .job-item');

        if (triggers.length) {
            triggers.forEach((el) => {
                el.addEventListener('click', () => {
                    if (locale === 'pt') {
                        handleLoginFlow("#login")
                    }
                    else {
                        setIsOpen(true)
                    }
                });
            })
        }
    }, []);

    return isOpen && <ModalEmail isOpen={setIsOpen} />
}

export default ShowPopup;