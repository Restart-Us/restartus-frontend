'use client'
import { plus_jakarta_sans } from '@/app/fonts'
import { cn } from '@/shared/lib/utils'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next-intl/link'
import Image from 'next/image'
import { IoClose } from 'react-icons/io5'
import '../../styles/theme.css'

const Header = () => {
  const [locale, t] = [useLocale(), useTranslations('Header')]

  return (
    <>
      <header className="drawer absolute top-0 py-2 bg-[--restartus-bg-color]">
        <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content flex flex-col">
          {/* Navbar */}
          <div className="w-full navbar bg-[--restartus-bg-color]">
            <div className="flex-none absolute left-0 hidden mr-[60px] lg:block">
              <ul className="menu menu-horizontal text-gray-50">
                {/* Navbar menu content here */}
                <li>
                  <a className={plus_jakarta_sans.className} href="https://restartus.org/cv-tools/">
                    {t('menu1')}
                  </a>
                </li>
                <li>
                  <a className={cn('trigger-modal', plus_jakarta_sans.className)} href="#!">
                    {t('menu2')}
                  </a>
                </li>
                <li>
                  <a href="https://restartus.org/shop/" className={plus_jakarta_sans.className}>
                    {t('menu3')}
                  </a>
                </li>
              </ul>
            </div>
            <div className="flex-none lg:hidden relative">
              <label
                htmlFor="my-drawer-3"
                aria-label="open sidebar"
                className={`btn absolute left -top-[21px] btn-square btn-ghost`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block w-6 h-6 text-gray-100 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </label>
            </div>
            {locale !== 'pt' && (
              <Link
                href="/contact"
                locale="pt"
                className="inline-flex absolute md:hidden md:left-[none] left-14 top-[30%] h-10 w-1/2 py-0.5"
              >
                <Image
                  src="/assets/artPortugal.webp"
                  alt="Portugal"
                  className="rounded-full border-[#fff] height-[auto] w-6 h-6 "
                  width={50}
                  height={34}
                />
                {/* <span>PT</span> */}
              </Link>
            )}

            <div className={`h-[40px] w-full flex-1  flex justify-center items-center`}>
              <span className="md:hidden">
                <Image
                  src="/assets/logo.svg"
                  alt="Logo"
                  width={150}
                  height={45}
                  className="w-[150px]"
                  priority
                />
              </span>
            </div>
            <div className="inline-flex items-center absolute right-2 md:right-4 md:min-w-[286px] justify-end">
              {locale === 'en' && (
                <Link
                  href="/contact"
                  locale="pt"
                  className="md:inline-flex hidden justify-end mr-4  h-10 py-0.5"
                >
                  <Image
                    src="/assets/artPortugal.webp"
                    alt="Portugal"
                    className="rounded-full border-[#fff] height-[auto] w-8 h-8  "
                    width={50}
                    height={34}
                  />
                </Link>
              )}

              <button
                onClick={() => { }}
                className={`btn-cta-login ${locale !== 'pt' && ' !p-2 md:p-[10px] '
                  } max-w-[106px] md:max-w-none text-black top-[14px] bg-[#FFCA2C] ${plus_jakarta_sans.className
                  }`}
              >
                {t('button1')}
              </button>
            </div>
          </div>
        </div>
        <div className="drawer-side z-50">
          <label
            htmlFor="my-drawer-3"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <ul className="menu p-4 w-80 min-h-full text-gray-50 bg-[--restartus-bg-color]">
            {/* Sidebar content here */}
            <li className="flex mb-4 flex-row items-center">
              <label
                htmlFor="my-drawer-3"
                className={`py-0.5 h-10 pr-2 min-h-0 btn btn-ghost justify-end w-full inline-flex`}
              >
                <IoClose color="#e1e1e1" size={25} />
              </label>
            </li>
            <li className="text-2xl">
              <a href="https://restartus.org/cv-tools/">{t('menu1')}</a>
            </li>
            <li className="text-2xl">
              <a className="trigger-modal" href="#!">
                {t('menu2')}
              </a>
            </li>
            <li className="text-2xl">
              <a href="https://restartus.org/shop/">{t('menu3')}</a>
            </li>
            <li className="flex flex-row mt-2">
              {locale === 'en' && (
                <>
                  <Link href="/contact" locale="pt" className="inline-flex h-10 w-1/2 py-0.5">
                    <Image
                      src="/assets/artPortugal.webp"
                      alt="Portugal"
                      className="border border-solid border-[#fff] height-[auto] w-6 h-6 rounded-full md:w-auto"
                      width={50}
                      height={34}
                    />
                  </Link>
                  <Link
                    href="/contact"
                    locale="pt"
                    className="font-bold w-1/2 justify-end inline-flex"
                  >
                    PT
                  </Link>
                </>
              )}
            </li>
          </ul>
        </div>
      </header>
    </>
  )
}

export default Header
