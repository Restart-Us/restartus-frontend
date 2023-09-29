"use client";
import React from "react";
import { plus_jakarta_sans } from "@/app/fonts";
import { useLocale, useTranslations } from "next-intl";
import JobItem from "./JobItem";
import ModalEmail from "./ModalEmail";


const Job = () => {

    const [locale, t] = [useLocale(), useTranslations('jobSection')];

    const [isOpen, setIsOpen] = React.useState<boolean>(false)

    const Item = ({ title, numbers, sum = false }: { title: string, numbers: number, sum?: boolean }) => {
        return <>
            <li className="bg-[#1C1E1F] w-[268px] h-[123px] rounded-[10px] p-[20px]  flex flex-col justify-between max-w-[calc(25%_-_40px)]">
                <p className={`${plus_jakarta_sans.className} text-[#F4B457] text-[32px] font-medium`}>{numbers} {sum && '+'}</p>
                <h4 className={`${plus_jakarta_sans.className} text-lg font-medium text-[#ffffff] mb-2.5`}>{title}</h4>
            </li>
        </>
    }

    return (
        <>
            <section className="bg-[color:var(--color-background)] w-full h-auto md:min-h-[334px] px-5 py-0">

                <div className="max-w-[1140px] m-auto py-[25px]">
                    <ul className="flex flex-wrap justify-center md:justify-evenly items-center basis-auto grow shrink self-auto gap-[0px] md:gap-[15px]">
                        <JobItem title={t('offers')} numbers={58.000} sum />

                        <JobItem title={t('employers')} numbers={11.500} sum />

                        <JobItem title={t('remoteJobs')} numbers={370} sum />

                        <JobItem title={t('inPersonJobs')} numbers={57.700} sum />

                        <li className="max-w-full text-center text-[#ffffff]  text-xl font-[normal] leading-[1.3em] md:w-[var(--container-widget-width,50%_)]">
                            <p className={`${plus_jakarta_sans.className} h-full text-center text-[#ffffff] text-lg md:text-xl font-light leading-[1.3em] pt-[30px]  md:pt-10 pb-0 px-0`}>
                                {t('searchDescription')}
                            </p>
                        </li>

                        <li className="w-full justify-center flex pt-[15px] md:pt-[0px]">
                            <button aria-label={t('searchButton')} onClick={() => setIsOpen(true)} className={`${plus_jakarta_sans.className} hover:text-[#fff] hover:bg-[color:var(--e-global-color-secondary_)] font-semibold fill-black text-[#000000] bg-[#F4B457] w-auto shadow-none no-underline text-[15px] text-center transition-all duration-[0.3s] inline-block leading-none box-border px-6 py-3 rounded-[3px]`}>
                                {t('searchButton')}
                            </button>
                        </li>

                    </ul>
                </div>

                {isOpen && <ModalEmail isOpen={setIsOpen} /> }

            </section>
        </>
    );
};

export default Job;
