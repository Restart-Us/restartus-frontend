"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const PopularJobListings = () => {
    const [visibleCount, setVisibleCount] = useState(8);

    const jobs = [

        { title: 'Recepcionista', vacancies: 4551 },
        { title: 'Atendente Part-Time', vacancies: 84 },
        { title: 'Vendedor/A', vacancies: 1064 },
        { title: 'Enfermagem', vacancies: 243 },
        { title: 'Assistente Administrativo', vacancies: 987 },
        { title: 'Auxiliar De Escritório', vacancies: 123 },
        { title: 'Motorista', vacancies: 4567 },
        { title: 'Auxiliar De Limpeza', vacancies: 2345 },
        { title: 'Armazenista', vacancies: 678 },
        { title: 'Gerente De Marketing', vacancies: 789 },
        { title: 'Secretária', vacancies: 3456 },
        { title: 'Suporte Ao Cliente', vacancies: 789 },
        { title: 'hotel', vacancies: 2151 },
        { title: 'part-time com/sem experiência', vacancies: 1003 },
        { title: 'motorista pesados', vacancies: 599 },
        { title: 'recursos humanos', vacancies: 2171 },
        { title: 'de cozinha', vacancies: 1547 },
        { title: 'motorista de pesados', vacancies: 599 },
        { title: 'imediato', vacancies: 4709 },
        { title: 'trabalhadores para part-time', vacancies: 1155 },
        { title: 'de part-time na', vacancies: 1324 },
        { title: 'precisa-se telefonista', vacancies: 1479 },
        { title: 'entrada imediata', vacancies: 755 },
        { title: 'de um part-time', vacancies: 877 },
        { title: 'responsável técnico informatica', vacancies: 1250 },
        { title: 'empregada de limpeza - zona de', vacancies: 157 },
        { title: 'empresa colaboradores', vacancies: 4723 },
        { title: 'limpeza em part-time', vacancies: 173 },
        { title: 'auxiliar (m/f)', vacancies: 1391 },
        { title: 'junte-se a nós', vacancies: 4762 },
        { title: 'vendedores com ou sem experiência', vacancies: 433 },
        { title: 'trabalhador de limpeza part-time', vacancies: 156 },
        { title: 'engenheiro de software', vacancies: 892 },
        { title: 'desenvolvedor frontend', vacancies: 567 },
        { title: 'backend developer', vacancies: 623 },
        { title: 'analista de dados', vacancies: 445 },
        { title: 'gestor de projetos', vacancies: 782 },
        { title: 'administrativo', vacancies: 1893 },
        { title: 'secretária executiva', vacancies: 432 },
        { title: 'recepcionista', vacancies: 976 },
        { title: 'auxiliar de escritório', vacancies: 1244 },
        { title: 'operador de call center', vacancies: 2567 },
        { title: 'atendimento ao cliente', vacancies: 3211 },
        { title: 'vendedor de loja', vacancies: 1876 },
        { title: 'operador de caixa', vacancies: 1543 },
        { title: 'repositor', vacancies: 887 },
        { title: 'estoquista', vacancies: 665 },
        { title: 'auxiliar de logística', vacancies: 1232 },
        { title: 'motorista de entregas', vacancies: 976 },
        { title: 'enfermeiro', vacancies: 1543 },
        { title: 'técnico de enfermagem', vacancies: 887 },
        { title: 'auxiliar de saúde', vacancies: 765 },
        { title: 'médico', vacancies: 432 },
        { title: 'fisioterapeuta', vacancies: 334 },
        { title: 'professor', vacancies: 1122 },
        { title: 'educador infantil', vacancies: 445 },
        { title: 'auxiliar de educação', vacancies: 667 },
        { title: 'consultor comercial', vacancies: 1876 },
        { title: 'gestor de vendas', vacancies: 665 },
        { title: 'assistente de marketing', vacancies: 443 },
        { title: 'social media manager', vacancies: 332 },
        { title: 'designer gráfico', vacancies: 445 },
        { title: 'web designer', vacancies: 334 },
        { title: 'arquiteto', vacancies: 223 },
        { title: 'engenheiro civil', vacancies: 445 },
        { title: 'técnico de construção', vacancies: 667 },
        { title: 'eletricista', vacancies: 887 },
        { title: 'canalizador', vacancies: 445 },
        { title: 'carpinteiro', vacancies: 334 },
        { title: 'pintor', vacancies: 443 },
        { title: 'serralheiro', vacancies: 332 },
        { title: 'mecânico', vacancies: 665 },
        { title: 'técnico de manutenção', vacancies: 778 },
        { title: 'operador de máquinas', vacancies: 998 },
        { title: 'soldador', vacancies: 445 },
        { title: 'torneiro mecânico', vacancies: 334 },
        { title: 'padeiro', vacancies: 443 },
        { title: 'pasteleiro', vacancies: 332 },
        { title: 'cozinheiro', vacancies: 887 },
        { title: 'ajudante de cozinha', vacancies: 1122 },
        { title: 'empregado de mesa', vacancies: 1543 },
        { title: 'barman', vacancies: 445 },
        { title: 'agricultor', vacancies: 334 },
        { title: 'jardineiro', vacancies: 443 },
        { title: 'tratador de animais', vacancies: 223 },
        { title: 'veterinário', vacancies: 178 },
        { title: 'esteticista', vacancies: 445 },
        { title: 'cabeleireiro', vacancies: 556 },
        { title: 'personal trainer', vacancies: 334 },
        { title: 'instrutor de fitness', vacancies: 223 },
        { title: 'contabilista', vacancies: 445 },
        { title: 'auditor', vacancies: 334 },
        { title: 'consultor financeiro', vacancies: 443 },
        { title: 'analista financeiro', vacancies: 332 },
        { title: 'advogado', vacancies: 223 },
        { title: 'técnico jurídico', vacancies: 178 }
    ];

    const formatUrlString = (str: string) => {
        return str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Remove acentos
            .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais
            .replace(/\s+/g, '-') // Substitui espaços por hífens
            .replace(/-+/g, '-') // Remove hífens duplicados
            .replace(/^-|-$/g, ''); // Remove hífens no início e fim
    };

    const loadMore = () => {
        setVisibleCount(prev => Math.min(prev + 15, jobs.length));
    };

    return (
        <div className="h-max bg-[#1C1E1F] p-6">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-white text-3xl md:text-4xl font-bold mb-4">
                        Ofertas de emprego populares Portugal
                    </h1>
                </header>

                <main>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {jobs.map((job, index) => (
                            <Link
                                target='_blank'
                                href={`https://restartus.org/emprego/portugal/${formatUrlString(job.title)}`}
                                key={index}
                                className={`block ${index >= visibleCount ? 'hidden md:hidden lg:hidden' : ''}`}
                            >
                                <article className="p-4 bg-[#2A2D2E] rounded-lg hover:bg-[#3A3D3E] transition-all">
                                    <h2 className="text-[#D4B88C] text-lg font-medium mb-2 capitalize">
                                        {job.title}
                                    </h2>
                                    <p className="text-gray-400">
                                        {job.vacancies.toLocaleString()} vagas
                                    </p>
                                </article>
                            </Link>
                        ))}
                    </div>

                    {visibleCount < jobs.length ? (
                        <button
                            onClick={loadMore}
                            className="mt-8 submit flex items-center text-blue-400 hover:text-blue-300 "
                            aria-controls="job-listings"
                            aria-expanded={visibleCount === jobs.length}
                        >
                            Mais pesquisas
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    ) :
                        (
                            <a
                                href='https://restartus.org/emprego/#keywords-list'
                                className="mt-8 submit flex items-center text-blue-400 hover:text-blue-300 "
                                aria-controls="job-listings"
                                aria-expanded={visibleCount === jobs.length}
                            >
                                Mais pesquisas
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </a>
                        )}
                </main>
            </div>
        </div>
    );
};

export default PopularJobListings;