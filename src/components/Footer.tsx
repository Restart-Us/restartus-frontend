'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { plus_jakarta_sans } from '@/app/fonts'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next-intl/link'
import { createContact } from '@/services/contactService'

const Footer = () => {
  const [locale, t] = [useLocale(), useTranslations('footer')]

  const [email, setEmail] = useState('')

  const handleEmailChange = (event: any) => {
    setEmail(event.target.value)
  }

  const handleSubmit = async (event: any) => {
    event.preventDefault()
    const result = await createContact(email, locale)
    const encodedEmail = encodeURIComponent(email)
    window.open(`/signup?email=${encodedEmail}`, '_self')
  }

  return (
    <>
      <footer
        className={`relative w-full bg-[#000] ${plus_jakarta_sans.className}`}
        style={plus_jakarta_sans.style}
      >
        <div className="relative max-w-[1140px] max-w-[calc(1140px_+_40px)] px-5 py-0 mx-auto text-[#fff] flex relative justify-between flex-col items-center border-solid border-[1px_0px_0px_0px] border-[#8C8C8C]">
          <div className="block md:hidden md:w-[32.758%] max-w-[90%] text-center pb-5">
            <h2 className="text-xl font-bold pb-[14px]">{t('title4')}</h2>

            <h3 className={plus_jakarta_sans.className}>{t('description1')}</h3>

            <form
              action=""
              onSubmit={handleSubmit}
              method="post"
              className="w-full h-[46px] bg-[#ffffff] mt-5 rounded-[5px] flex bg-white"
            >
              <input
                type="email"
                value={email}
                onChange={handleEmailChange}
                required
                placeholder={t('description2')}
                className="w-full h-[46px] text-[#000] outline-none w-[calc(100%_-_34px)] p-4 rounded-[5px]"
              />
              <button className="transition-transform duration-[0.3s] submit ease-[ease] hover:translate-x-[3px] min-w-[36px]">
                <Image
                  src={'/assets/icoArrowEmail.svg'}
                  className="ml-[5px] mr-[3px] my-0"
                  width="18"
                  height="18"
                  alt=""
                />
              </button>
            </form>
          </div>

          <div className="flex relative flex-col md:flex-row w-[100%] justify-between w-full pt-[30px] border-t-[#8C8C8C] border-t border-solid items-start">
            <div className="md:max-w-[67%] w-[100%]">
              <div className="mb-5 pl-2.5">
                <h2>
                  <Image
                    src="/assets/artLogoRestartUs.svg"
                    alt="RestartUs"
                    className="w-[28vw] h-auto max-w-[120px] md:max-[218px] md:max-w-[218px]"
                    width={218}
                    height={38}
                  ></Image>
                </h2>
              </div>

              <div className="flex justify-between flex-col md:flex-row ">
                <nav className="p-[10px] md:w-[33.333%]">
                  <h2 className="md:text-[22px] font-semibold pb-[14px] text-sm">{t('title1')}</h2>

                  <ul>
                    <li>
                      <Link
                        href="/about"
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5 no-popup"
                      >
                        {t('link1')}
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/smartcities"
                        className="no-popup text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        Smart Cities
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="https://www.restartusacademy.org/"
                        className="no-popup text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        RestartUs Academy
                      </Link>
                    </li>

                    <li>
                      <a
                        href="https://shop.restartus.org/"
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link2')}
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://restartus.org/wp-content/uploads/2023/06/RCTWhitepaper.pdf"
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link3')}
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://restartus.org/parcerias-de-impacto/"
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link4')}
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://restartus.org/premios/"
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link5')}
                      </a>
                    </li>

                    <li>
                      {locale === 'pt' && (
                        <a
                          href="https://www.youtube.com/watch?v=vtLHcoj5_yA"
                          target="_blank"
                          className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                        >
                          {t('link6')}
                        </a>
                      )}
                    </li>
                  </ul>
                </nav>
                <nav className="p-[10px] md:w-[33.333%]">
                  <h2 className="md:text-[22px] font-semibold pb-[14px] text-sm">{t('title2')}</h2>

                  <ul>
                    {locale === 'pt' ? (
                      <>
                        <li>
                          <Link
                            target='_blank'
                            href="https://restartus.org/emprego/"
                            className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                          >
                            Vagas por localidade
                          </Link>
                        </li>
                        <li>
                          <Link
                            target='_blank'
                            href="https://restartus.org/emprego/portugal"
                            className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                          >
                            Vagas em Portugal
                          </Link>
                        </li>
                      </>
                    ) : (
                      <></>
                    )}
                    <li>
                      <Link
                        href=""
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link7')}
                      </Link>
                    </li>

                    <li>
                      <Link
                        href=""
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link8')}
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="https://restartus.org/termos-de-uso/"
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link9')}
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="https://restartus.org/politica-de-privacidade/"
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link10')}
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="https://restartus.org/cookies/"
                        className="text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link11')}
                      </Link>
                    </li>
                  </ul>
                </nav>
                <nav className="p-[10px] md:w-[33.333%]">
                  <h2 className="md:text-[22px] font-semibold pb-[14px] text-sm">{t('title3')}</h2>

                  <ul>
                    <li>
                      <Link
                        href="/contact"
                        className="no-popup text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link12')}
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/contact"
                        className="no-popup text-[#AAADB3] fill-[#AAADB3] text-sm font-normal leading-5 transition-[0.4s] flex items-center px-0 py-1.5"
                      >
                        {t('link13')}
                      </Link>
                    </li>
                  </ul>
                </nav>
              </div>

              <div className="pt-[20px]">
                <ul className="flex md:justify-start justify-evenly items-center">
                  <li>
                    <Image
                      src={`/assets/artFederPB.webp`}
                      width={150}
                      height={46}
                      className="max-w-[80px] md:max-w-[100%]"
                      alt=""
                    />
                  </li>

                  <li>
                    <Image
                      src={`/assets/artNorte2020.webp`}
                      width={170}
                      height={46}
                      className="max-w-[80px] md:max-w-[100%] md:pl-[20px]"
                      alt=""
                    />
                  </li>

                  <li>
                    <Image
                      src={`/assets/artPortugal2020.webp`}
                      width={150}
                      height={46}
                      className="max-w-[80px] md:max-w-[100%] md:pl-[20px]"
                      alt=""
                    />
                  </li>
                </ul>
              </div>
            </div>

            <div className="hidden md:block md:w-[32.758%]">
              <h2 className="text-xl font-bold pb-[14px]">{t('title4')}</h2>

              <h3>{t('description1')}</h3>

              <form
                action=""
                onSubmit={handleSubmit}
                method="post"
                className="w-full h-[46px] bg-[#ffffff] mt-5 rounded-[5px] flex bg-white"
              >
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  required
                  placeholder={t('description2')}
                  className="w-full h-[46px] text-[#000] outline-none w-[calc(100%_-_34px)] p-4 rounded-[5px]"
                />
                <button className="transition-transform duration-[0.3s] submit ease-[ease] hover:translate-x-[3px] min-w-[36px]">
                  <Image
                    src={'/assets/icoArrowEmail.svg'}
                    className="ml-[5px] mr-[3px] my-0"
                    width="18"
                    height="18"
                    alt=""
                  />
                </button>
              </form>
            </div>
          </div>

          <div className="flex relative flex-col md:flex-row justify-between items-center  pb-[14px] w-full mt-[50px] pt-[10px] border-solid border-t-[#8C8C8C] border-t border-solid">
            <div>
              <p className="text-center text-xs md:text-base font-light p-5">{t('copyright')}</p>
            </div>
            <div>
              <ul className="flex gap-3.5 px-5">
                <li>
                  <Link
                    href="https://www.facebook.com/restartuspt"
                    title="Facebook"
                    target="_blank"
                    className="bg-[#F4B457] h-[32px] w-[32px] md:h-[42px] md:w-[42px] items-center justify-center flex rounded-[50%] hover:opacity-90 hover:text-[#fff]"
                  >
                    <svg
                      className="gap-3.5 fill-black w-[16px]  md:w-[21px]"
                      viewBox="0 0 512 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"></path>
                    </svg>
                  </Link>
                </li>

                <li>
                  <Link
                    href="https://www.instagram.com/restartuspt/"
                    title="Instagram"
                    target="_blank"
                    className="bg-[#F4B457] h-[32px] w-[32px] md:h-[42px] md:w-[42px] items-center justify-center flex rounded-[50%] hover:opacity-90 hover:text-[#fff]"
                  >
                    <svg
                      className="gap-3.5 fill-black w-[16px]  md:w-[21px]"
                      viewBox="0 0 448 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
                    </svg>
                  </Link>
                </li>

                <li>
                  <Link
                    href="https://www.linkedin.com/company/restartus/"
                    title="Linkedin"
                    target="_blank"
                    className="bg-[#F4B457] h-[32px] w-[32px] md:h-[42px] md:w-[42px] items-center justify-center flex rounded-[50%] hover:opacity-90 hover:text-[#fff]"
                  >
                    <svg
                      className="gap-3.5 fill-black w-[16px]  md:w-[21px]"
                      viewBox="0 0 448 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                    </svg>
                  </Link>
                </li>

                <li>
                  <Link
                    href="https://www.youtube.com/channel/UClX_SuWEuWLLaTydAU2esIg"
                    title="Youtube"
                    target="_blank"
                    className="bg-[#F4B457] h-[32px] w-[32px] md:h-[42px] md:w-[42px] items-center justify-center flex rounded-[50%] hover:opacity-90 hover:text-[#fff]"
                  >
                    <svg
                      className="gap-3.5 fill-black w-[16px]  md:w-[21px]"
                      viewBox="0 0 576 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"></path>
                    </svg>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
