import React from 'react';
import Link from 'next/link';

const JobListings = () => {
    const cities = [
        { name: 'Lisboa', jobs: 15862 },
        { name: 'Porto', jobs: 5728 },
        { name: 'Braga', jobs: 1504 },
        { name: 'Aveiro', jobs: 909 },
        { name: 'Coimbra', jobs: 744 },
        { name: 'Faro', jobs: 684 },
        { name: 'Oeiras', jobs: 684 },
        { name: 'Vila Nova de Gaia', jobs: 662 },
        { name: 'Setúbal', jobs: 646 },
        { name: 'Leiria', jobs: 625 },
        { name: 'Maia', jobs: 571 },
        { name: 'Sintra', jobs: 561 },
        { name: 'Amadora', jobs: 542 },
        { name: 'Home office', jobs: 425 },
        { name: 'Viana do Castelo', jobs: 386 },
        { name: 'Cascais', jobs: 365 }
    ];

    const formatUrlString = (str: string) => {
        return str.toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/ /g, '-');
    };

    return (
        <div className="h-max bg-[#1C1E1F] p-6">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-white text-3xl md:text-4xl font-bold mb-4">
                    Procura de emprego por cidade, emprego em Portugal
                </h1>
                <p className="text-gray-300 mb-8">
                    Mais de 20 regiões Portugal, disponíveis para você pesquisar. Encontre um emprego que corresponda ao seu pedido.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {cities.slice(0, 8).map((city, index) => (
                        <Link
                            target='_blank'
                            href={`https://restartus.org/emprego/portugal/${formatUrlString(city.name)}`}
                            key={index}
                            className="block"
                        >
                            <article className="p-4 bg-[#2A2D2E] rounded-lg hover:bg-[#3A3D3E] transition-colors">
                                <h2 className="text-[#F4B457] text-lg font-medium mb-2">
                                    {city.name}
                                </h2>
                                <p className="text-gray-400">
                                    {city.jobs.toLocaleString()} vagas
                                </p>
                            </article>
                        </Link>
                    ))}
                </div>

                <a href="https://restartus.org/emprego/" className="mt-6 submit text-blue-400 hover:text-blue-300 flex items-center">
                    Mais localidades
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </div>
    );
};

export default JobListings;