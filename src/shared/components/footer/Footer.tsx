'use client'
import { plus_jakarta_sans } from '@/app/fonts'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'

export const Footer = () => {
  const t = useTranslations('footer')

  const linkClass =
    'text-[#a8b0d0] hover:text-white text-sm transition-colors duration-200 leading-relaxed'

  return (
    <footer id="contact" className={`relative w-full bg-[#0E0E2A] ${plus_jakarta_sans.className}`}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16">

        {/* Main row: logo left, columns right */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-0">

          {/* Logo */}
          <div className="md:w-[28%] flex-shrink-0 flex items-start">
            <Link href="/smartcities">
              <Image
                src="/assets/logo.svg"
                alt="RestartUs"
                className="w-[154px] md:w-[176px] h-auto"
                width={176}
                height={42}
              />
            </Link>
          </div>

          {/* Nav columns */}
          <div className="flex flex-wrap gap-10 md:gap-0 md:flex-nowrap md:w-[72%] justify-between">

            {/* Solutions */}
            <nav className="min-w-[130px]">
              <h3 className="text-white text-sm font-semibold mb-5 tracking-wide uppercase">
                {t('titleSolutions')}
              </h3>
              <ul className="space-y-3">
                <li><Link href="/smartcities/solutions/jobmod-citizen-app" className={linkClass}>{t('linkJobMod')}</Link></li>
                <li><Link href="/smartcities/solutions/ai-as-a-service" className={linkClass}>{t('linkAIaaS')}</Link></li>
                <li><Link href="/smartcities/solutions/data-as-a-service" className={linkClass}>{t('linkDaaS')}</Link></li>
                <li><Link href="/smartcities/solutions/ai-workforce-intel-dashboards" className={linkClass}>{t('linkDashboards')}</Link></li>
                <li><Link href="/smartcities/solutions/smart-workforce-infrastructure" className={linkClass}>{t('linkHardware')}</Link></li>
              </ul>
            </nav>

            {/* Cases */}
            <nav className="min-w-[110px]">
              <h3 className="text-white text-sm font-semibold mb-5 tracking-wide uppercase">
                {t('titleCases')}
              </h3>
              <ul className="space-y-3">
                <li><Link href="/cases/portugal" className={linkClass}>{t('linkPortugal')}</Link></li>
                <li><Link href="/cases/angola" className={linkClass}>{t('linkAngola')}</Link></li>
                <li><Link href="/solutions/gamified-marketplace" className={linkClass}>{t('linkPlatformRewards')}</Link></li>
              </ul>
            </nav>

            {/* Company */}
            <nav className="min-w-[100px]">
              <h3 className="text-white text-sm font-semibold mb-5 tracking-wide uppercase">
                {t('titleCompany')}
              </h3>
              <ul className="space-y-3">
                <li><Link href="/vision" className={linkClass}>{t('linkOurVision')}</Link></li>
              </ul>
            </nav>

            {/* Contact */}
            <nav className="min-w-[170px]">
              <h3 className="text-white text-sm font-semibold mb-5 tracking-wide uppercase">
                {t('titleContact')}
              </h3>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:info@restartus.org" className={linkClass}>
                    info@restartus.org
                  </a>
                </li>
              </ul>
            </nav>

            {/* Follow */}
            <nav className="min-w-[80px]">
              <h3 className="text-white text-sm font-semibold mb-5 tracking-wide uppercase">
                {t('titleFollow')}
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://www.linkedin.com/company/restartus/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </nav>

          </div>
        </div>

        {/* Divider + copyright */}
        <div className="border-t border-white/15 mt-14 pt-6">
          <p className="text-white/50 text-sm">{t('copyright')}</p>
        </div>

      </div>
    </footer>
  )
}
