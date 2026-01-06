import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';

const JobSources = () => {
    const [locale, t] = [useLocale(), useTranslations('jobSources')];

    const sources = [
        { name: 'LinkedIn', logo: '/images/job-sources/linkedin.png', height: 25 },
        { name: 'Careejet', logo: '/images/job-sources/careejet.png', height: 25 },
        { name: 'NetEmprego', logo: '/images/job-sources/netemprego.png', height: 25 },
        { name: 'ExpressoEmprego', logo: '/images/job-sources/expressoemprego.png', height: 25 },
        { name: 'IBEP', logo: '/images/job-sources/ibep.png', height: 25 },
        { name: 'ITJobs', logo: '/images/job-sources/itjobs.png', height: 25 },
        { name: 'Jooble', logo: '/images/job-sources/jooble.png', height: 25, showOnLg: true },
        { name: 'ExpressoEmprego2', logo: '/images/job-sources/expressoemprego.png', height: 25, showOnXl: true },
        { name: 'SapoEmprego', logo: '/images/job-sources/sapoemprego.png', width: 100, showOnXl: true },
        { name: 'TuriJobs', logo: '/images/job-sources/turijobs.png', height: 25, showOn2Xl: true },
    ];

    return (
        <div className="w-full">
            <p className="mb-1 font-bold text-xl text-white opacity-90">
                <small>{t('description')}</small>
            </p>
            <div className="flex flex-wrap items-center gap-2">
                {sources.map((source) => (
                    <div
                        key={source.name}
                        className={`opacity-90 ${source.showOnLg ? 'hidden lg:block' :
                            source.showOnXl ? 'hidden xl:block' :
                                source.showOn2Xl ? 'hidden 2xl:block' : ''
                            }`}
                    >
                        <Image
                            src={source.logo}
                            alt={`${source.name} logo`}
                            width={source.width || Number(source.height) * 2}
                            height={source.height || Number(source.width) / 2}
                            className="h-[25px] w-auto"
                        />
                    </div>
                ))}
                <p className='text-xl font-bold'>
                    <small className="text-white opacity-90">{t('descriptionEnd')}</small>
                </p>
            </div>
        </div>
    );
};

export default JobSources;