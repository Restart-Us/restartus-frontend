"use client"
import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { IoSearch, IoLocation, IoClose, IoFilter, IoChevronDown } from "react-icons/io5";
import JobSources from './JobSources';
import { portugueseCities } from '@/lib/utils';
import { useLocale, useTranslations } from 'next-intl';
import ModalEmail from './ModalEmail';
import Image from 'next/image';
import { jobTitles } from '@/lib/data/job-titles';

const remoteTerms = ['remoto', 'home-office', 'home office', 'homeoffice', 'remote'];

interface JobSuggestion {
    title: string;
    isExactMatch: boolean;
    isUserQuery?: boolean;
    similarity?: number;
}

interface JobSearchResponse {
    suggestions: JobSuggestion[];
    isPopularJob: boolean;
    originalQuery?: string;
}

interface JobTypeFilter {
    efetivo: boolean;
    temporario: boolean;
    estagio: boolean;
}

interface SearchState {
    searchQuery: string;
    locationQuery: string;
    isPopularJob: boolean;
    jobTypeFilter: JobTypeFilter;
}

interface SearchInputProps {
    isModal?: boolean;
    currentState: SearchState;
    setCurrentState: React.Dispatch<React.SetStateAction<SearchState>>;
    handleSubmit: (e: React.FormEvent, isModalForm?: boolean) => void;
    locationQuery: string;
    setLocationQuery: React.Dispatch<React.SetStateAction<string>>;
    handleModalEmail?: (e: boolean) => void;
}

// Interface for SearchPopup props
interface SearchPopupProps {
    isOpen: boolean;
    onClose: () => void;
    currentState: SearchState;
    setCurrentState: React.Dispatch<React.SetStateAction<SearchState>>;
    handleSubmit: (e: React.FormEvent, isModalForm?: boolean) => void;
    locationQuery: string;
    setLocationQuery: React.Dispatch<React.SetStateAction<string>>;
    handleModalEmail?: (e: boolean) => void;
}

// Interface for DesktopSearchTrigger props
interface DesktopSearchTriggerProps {
    onClick: () => void;
    t: (key: string) => string;
}

const SearchInput = memo(({
    isModal = false,
    currentState,
    setCurrentState,
    handleSubmit,
    locationQuery,
    setLocationQuery,
    handleModalEmail
}: SearchInputProps) => {
    const modalInputRef = useRef<HTMLInputElement>(null);
    const locationInputRef = useRef<HTMLInputElement>(null); // Nova ref para o input de localização
    const locationRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);
    const typeRef = useRef<HTMLDivElement>(null);
    const [filteredCities, setFilteredCities] = useState<string[]>([]);
    const [jobSuggestions, setJobSuggestions] = useState<JobSuggestion[]>([]);
    const [isLocationDropdownVisible, setIsLocationDropdownVisible] = useState(false);
    const [isJobDropdownVisible, setIsJobDropdownVisible] = useState(false);
    const [isTypeDropdownVisible, setIsTypeDropdownVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [locale, t] = [useLocale(), useTranslations('searchForm')];

    // Função para obter as cidades padrão com Remoto e Portugal no topo
    const getDefaultCities = useCallback(() => {
        return ['Remoto', 'Portugal', ...portugueseCities.filter(city =>
            city !== 'Remoto' && city !== 'Portugal'
        )];
    }, []);

    // Debounce function to prevent too many API calls
    const debounce = (func: Function, delay: number) => {
        let timeoutId: NodeJS.Timeout;
        return function (...args: any[]) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func(...args), delay);
        };
    };

    // Fetch job suggestions from unified API
    const fetchJobData = useCallback(async (query: string) => {
        if (!query || query.length < 2) {
            setJobSuggestions([]);
            setIsJobDropdownVisible(false);
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(`/api/job-suggestions?query=${encodeURIComponent(query)}`);
            const data: JobSearchResponse = await response.json();

            setJobSuggestions(data.suggestions);
            setIsJobDropdownVisible(data.suggestions.length > 0);

            // Update isPopularJob status based on API response
            setCurrentState(prev => ({
                ...prev,
                isPopularJob: data.isPopularJob
            }));

        } catch (error) {
            console.error('Error fetching job suggestions:', error);
        } finally {
            setIsLoading(false);
        }
    }, [setCurrentState]);

    // Create debounced version of the fetch function
    const debouncedFetchJobData = useCallback(
        debounce((query: string) => fetchJobData(query), 300),
        [fetchJobData]
    );

    const handleInputChange = useCallback((field: keyof SearchState) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        setCurrentState(prev => ({
            ...prev,
            [field]: value,
            isPopularJob: jobSuggestions.length > 0 && (jobSuggestions.map(suggestion => suggestion.title.toLowerCase())).includes(value.toLowerCase())
        }));

        if (field === 'searchQuery' && value.length >= 2) {
            debouncedFetchJobData(value);
        } else if (field === 'searchQuery') {
            setJobSuggestions([]);
            setIsJobDropdownVisible(false);
        }
    }, [setCurrentState, debouncedFetchJobData, jobSuggestions]);

    const handleJobTypeChange = (type: keyof JobTypeFilter) => {
        setCurrentState(prev => ({
            ...prev,
            jobTypeFilter: {
                ...prev.jobTypeFilter,
                [type]: !prev.jobTypeFilter[type]
            }
        }));
    };

    // Modificada para manter Remoto e Portugal no topo
    const filterCities = useCallback((searchText: string) => {
        if (!searchText.trim()) {
            return getDefaultCities();
        }

        const searchLower = searchText.toLowerCase();
        const isRemoteSearch = remoteTerms.some(term => term.includes(searchLower));

        // Filtrar as cidades que correspondem à busca
        const filtered = portugueseCities.filter(city =>
            city.toLowerCase().includes(searchLower)
        );

        // Certificar que Remoto e Portugal aparecem primeiro se corresponderem à busca
        const hasRemoto = filtered.includes('Remoto') || isRemoteSearch;
        const hasPortugal = filtered.includes('Portugal') || 'portugal'.includes(searchLower);

        // Remover Remoto e Portugal do array filtrado para evitar duplicações
        const filteredWithoutSpecial = filtered.filter(city =>
            city !== 'Remoto' && city !== 'Portugal'
        );

        // Construir o array final com a ordem correta
        const result = [];
        if (hasRemoto) result.push('Remoto');
        if (hasPortugal) result.push('Portugal');
        return [...result, ...filteredWithoutSpecial];
    }, [getDefaultCities]);

    const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setLocationQuery(value);
        setFilteredCities(filterCities(value));
        setIsLocationDropdownVisible(true);
    };

    const handleSelectCity = (city: string) => {
        setLocationQuery(city);
        setIsLocationDropdownVisible(false);
    };

    const handleSelectJob = (suggestion: JobSuggestion) => {
        if (suggestion.isUserQuery) {
            // If the user selects "Pesquisar por X", we keep their original query
            // but don't mark it as a popular job
            setCurrentState(prev => ({
                ...prev,
                isPopularJob: false
            }));
        } else {
            setCurrentState(prev => ({
                ...prev,
                searchQuery: suggestion.title,
                isPopularJob: suggestion.isExactMatch // Only mark as popular if it's an exact match
            }));
        }
        setIsJobDropdownVisible(false);
    };

    const handleClickOutside = useCallback((e: MouseEvent) => {
        if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
            setIsLocationDropdownVisible(false);
        }
        if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
            setIsJobDropdownVisible(false);
        }
        if (typeRef.current && !typeRef.current.contains(e.target as Node)) {
            setIsTypeDropdownVisible(false);
        }
    }, []);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            setIsLocationDropdownVisible(false);
            setIsJobDropdownVisible(false);
            setIsTypeDropdownVisible(false);
        }
    }, []);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleClickOutside, handleKeyDown]);

    // Get the selected job types as a formatted string
    const getSelectedTypesText = () => {
        const selectedTypes = [];
        if (currentState.jobTypeFilter.efetivo) selectedTypes.push('Efetivo');
        if (currentState.jobTypeFilter.temporario) selectedTypes.push('Temporário');
        if (currentState.jobTypeFilter.estagio) selectedTypes.push('Estágio');

        if (selectedTypes.length === 0) return t('typeLabel') || 'Tipo?';
        return selectedTypes.join(', ');
    };

    // Toggle type dropdown
    const toggleTypeDropdown = () => {
        setIsTypeDropdownVisible(!isTypeDropdownVisible);
        setIsLocationDropdownVisible(false);
        setIsJobDropdownVisible(false);
    };

    return (
        <form onSubmit={(e) => handleSubmit(e, isModal)} className="w-full max-w-6xl mx-auto px-1">
            <div className={`rounded-xl bg-transparent ${!isModal && 'bg-white'}`}>
                <div className="flex md:flex-row flex-col">
                    {/* Job Search Input */}
                    <div className="flex-1 md:flex-auto md:w-[45%] flex items-center gap-3 px-4 py-3 bg-white rounded-xl md:rounded-l-xl md:rounded-r-none">
                        <IoSearch className="text-gray-400 min-w-5" size={20} />
                        <div className="w-full relative" ref={searchRef}>
                            <input
                                autoFocus
                                ref={isModal ? modalInputRef : null}
                                type="text"
                                id='search-form-input'
                                value={currentState.searchQuery}
                                onChange={handleInputChange('searchQuery')}
                                required
                                className="w-full text-base text-gray-700 bg-transparent placeholder-gray-500 focus:outline-none"
                                placeholder={t("placeholder")}
                                onClick={() => {
                                    if (locale !== 'pt') {
                                        handleModalEmail?.(true);
                                    }
                                }}
                            />
                            {isLoading && (
                                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 mr-2">
                                    <div className="w-4 h-4 border-2 border-gray-300 border-t-[#ffca2c] rounded-full animate-spin"></div>
                                </div>
                            )}
                            {isJobDropdownVisible && jobSuggestions.length > 0 && (
                                <div className="absolute top-[94%] rounded-b-xl left-0 w-full mt-1 bg-white border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                                    {jobSuggestions.map((suggestion, index) => (
                                        <div
                                            key={`${suggestion.title}-${index}`}
                                            className={`p-2 hover:bg-gray-100 text-black cursor-pointer ${suggestion.isUserQuery ? 'border-t border-gray-200 text-gray-600 italic' : ''}`}
                                            onClick={() => handleSelectJob(suggestion)}
                                        >
                                            {suggestion.title}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="hidden md:block w-[1px] bg-gray-200 h-auto" />

                    {/* Location Input - Corrigido */}
                    <div className="flex-1 md:flex-auto md:w-[35%] relative flex items-center gap-3 px-4 py-3 bg-white mt-2.5 md:mt-0 rounded-xl md:rounded-none">
                        <IoLocation className="text-gray-500 min-w-5" size={20} />
                        <div className="w-full" ref={locationRef}>
                            <input
                                type="text"
                                ref={locationInputRef}
                                value={locationQuery}
                                onChange={handleLocationChange}
                                className="w-full text-base text-gray-700 bg-transparent placeholder-gray-500 focus:outline-none"
                                placeholder={t('locationPlaceholder')}
                                onClick={() => {
                                    if (locale !== 'pt') {
                                        handleModalEmail?.(true);
                                    } else {
                                        // Mostrar sugestões ao clicar, mesmo sem digitar
                                        setFilteredCities(getDefaultCities());
                                        setIsLocationDropdownVisible(true);
                                        setIsTypeDropdownVisible(false);
                                        setIsJobDropdownVisible(false);
                                    }
                                }}
                            />
                            {isLocationDropdownVisible && (
                                <div className="absolute top-[94%] rounded-b-xl left-0 w-full mt-1 bg-white border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                                    {filteredCities.length === 0 ? (
                                        <div className="p-2 text-gray-500">{t('notFoundLocation')}</div>
                                    ) : (
                                        filteredCities.map((city) => (
                                            <div
                                                key={city}
                                                className="p-2 hover:bg-gray-100 text-black cursor-pointer"
                                                onClick={() => handleSelectCity(city)}
                                            >
                                                {city}
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="hidden md:block w-[1px] bg-gray-200 h-auto" />

                    {/* Type Filter Dropdown */}
                    <div className="flex-1 md:w-[20%] md:flex-auto relative flex items-center gap-3 px-4 py-3 bg-white mt-2.5 md:mt-0 rounded-xl md:rounded-none" ref={typeRef}>
                        <IoFilter className="text-gray-500 min-w-5" size={20} />
                        <div
                            className="w-full flex items-center justify-between cursor-pointer"
                            onClick={toggleTypeDropdown}
                        >
                            <div className="text-gray-500 truncate">{getSelectedTypesText()}</div>
                            <IoChevronDown className="text-gray-500" size={16} />
                        </div>

                        {isTypeDropdownVisible && (
                            <div className="absolute top-[94%] rounded-b-xl left-0 w-full mt-1 bg-white text-black border-gray-200 rounded-lg shadow-lg z-50">
                                <div className="p-3">
                                    <label className="flex items-center mb-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={currentState.jobTypeFilter.efetivo}
                                            onChange={() => handleJobTypeChange('efetivo')}
                                            className="w-4 h-4 mr-2 accent-[#ffca2c]"
                                        />
                                        <span>Full-time / Inteiro / Efetivo</span>
                                    </label>
                                    <label className="flex items-center mb-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={currentState.jobTypeFilter.temporario}
                                            onChange={() => handleJobTypeChange('temporario')}
                                            className="w-4 h-4 mr-2 accent-[#ffca2c]"
                                        />
                                        <span>Part-time / Parcial / Temporário</span>
                                    </label>
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={currentState.jobTypeFilter.estagio}
                                            onChange={() => handleJobTypeChange('estagio')}
                                            className="w-4 h-4 mr-2 accent-[#ffca2c]"
                                        />
                                        <span>Estágio</span>
                                    </label>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Search Button */}
                    <button
                        type="submit"
                        className={`hidden ${locale === 'pt' && 'submit'} md:block bg-[#ffca2c] text-black font-bold px-8 py-3.5 rounded-r-xl whitespace-nowrap hover:bg-[#ffd75e] transition-colors`}
                    >
                        {t("searchButton")}
                    </button>
                </div>
            </div>

            {/* Mobile Submit Button */}
            <button
                type="submit"
                className="md:hidden submit w-full bg-[#ffca2c] text-black font-bold px-8 py-3.5 rounded-xl mt-2.5 hover:bg-[#ffd75e] transition-colors"
            >
                {t("searchButton")}
            </button>
        </form>
    );
});

SearchInput.displayName = 'SearchInput';

// Search Popup Component for Desktop - Com animações adicionadas
const SearchPopup = ({
    isOpen,
    onClose,
    currentState,
    setCurrentState,
    handleSubmit,
    locationQuery,
    setLocationQuery,
    handleModalEmail
}: SearchPopupProps) => {
    const t = useTranslations('searchForm');
    const popupRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            // setTimeout(() => {
            //     console.log('focus')
            //     document.getElementById('search-form-input')?.focus();
            // }, 100);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/50 transition-opacity duration-300 ease-in-out"
                onClick={onClose}
                style={{
                    opacity: 1,
                    animation: 'fadeIn 0.1s ease-in-out'
                }}
            ></div>
            <div
                ref={popupRef}
                className="relative bg-black border-2 border-[#454545] rounded-xl shadow-lg w-full max-w-6xl mx-4"
                style={{
                    opacity: 1,
                    transform: 'scale(1)',
                    animation: 'scaleIn 0.3s ease-in-out'
                }}
            >
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-white">{t('searchButton') || 'Pesquisa Avançada'}</h2>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-white"
                        >
                            <IoClose size={24} />
                        </button>
                    </div>
                    <SearchInput
                        currentState={currentState}
                        setCurrentState={setCurrentState}
                        handleSubmit={handleSubmit}
                        locationQuery={locationQuery}
                        setLocationQuery={setLocationQuery}
                        handleModalEmail={handleModalEmail}
                    />
                </div>
            </div>
        </div>
    );
};

// Desktop Search Trigger
const DesktopSearchTrigger = memo(({ onClick, t }: DesktopSearchTriggerProps) => {
    return (
        <div
            className="w-full cursor-pointer px-1 max-w-6xl mx-auto"
            onClick={onClick}
        >
            <div className="rounded-xl bg-transparent">
                <div className="flex items-center gap-3 pl-4 pr-0 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <IoSearch className="text-gray-500 min-w-5" size={20} />
                    <div className="flex-1 text-gray-500 text-base leading-6 py-3.5">{t('placeholder')}</div>
                    <button
                        type="submit"
                        className={`bg-[#ffca2c] text-black font-bold px-8 py-3.5 rounded-r-xl whitespace-nowrap hover:bg-[#ffd75e] transition-colors`}
                    >
                        {t("searchButton")}
                    </button>
                </div>
            </div>
        </div>
    );
});

DesktopSearchTrigger.displayName = 'DesktopSearchTrigger';

// Mobile Search Trigger
const MobileSearchTrigger = memo(({ onClick, t }: { onClick: () => void; t: (key: string) => string }) => {
    return (
        <div
            className="w-full cursor-pointer px-1"
            onClick={onClick}
        >
            <div className="rounded-xl bg-transparent">
                <div className="flex items-center gap-3 px-4 py-3.5 bg-white rounded-[50px]">
                    <IoSearch className="text-gray-500 min-w-5" size={20} />
                    <div className="text-gray-500 text-base leading-6 flex-1">{t('placeholder')}</div>
                </div>
            </div>
        </div>
    );
});

MobileSearchTrigger.displayName = 'MobileSearchTrigger';

const SearchForm = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDesktopPopupOpen, setIsDesktopPopupOpen] = useState(false);
    const [locationQuery, setLocationQuery] = useState('');
    const [isModalMounted, setIsModalMounted] = useState(false);
    const [desktopState, setDesktopState] = useState<SearchState>({
        searchQuery: '',
        locationQuery: '',
        isPopularJob: false,
        jobTypeFilter: {
            efetivo: false,
            temporario: false,
            estagio: false
        }
    });
    const [mobileState, setMobileState] = useState<SearchState>({
        searchQuery: '',
        locationQuery: '',
        isPopularJob: false,
        jobTypeFilter: {
            efetivo: false,
            temporario: false,
            estagio: false
        }
    });
    const [isMobile, setIsMobile] = useState(false);
    const [isOpenModalEmail, setIsOpenModalEmail] = useState(false);

    const [locale, t] = [useLocale(), useTranslations('searchForm')];

    const checkIsMobile = useCallback(() => {
        setIsMobile(window.innerWidth <= 768);
    }, []);

    useEffect(() => {
        checkIsMobile();
        window.addEventListener('resize', checkIsMobile);
        return () => window.removeEventListener('resize', checkIsMobile);
    }, [checkIsMobile]);

    function normalizePlaceName(name: string) {
        return name
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, '-');
    }

    function normalizeJobTitle(title: string) {
        return title
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, '-');
    }

    const handleSubmit = useCallback((e: React.FormEvent, isModalForm = false) => {
        e.preventDefault();
        const currentState = isModalForm ? mobileState : desktopState;
        const searchQuery = currentState.searchQuery.trim().toLowerCase();

        const isActuallyPopularJob = jobTitles.some(
            job => job.toLowerCase().trim() === searchQuery
        );

        const normalizedLocation = locationQuery && locationQuery !== 'Portugal'
            ? normalizePlaceName(locationQuery)
            : '';
        const normalizedJob = searchQuery ? normalizeJobTitle(searchQuery) : '';

        // Build the URL based on state information
        let url = 'https://restartus.org/emprego';

        // Prepare job type params
        const selectedTypes: string[] = [];
        if (currentState.jobTypeFilter.efetivo) selectedTypes.push('efetivo', 'inteiro', 'full-time');
        if (currentState.jobTypeFilter.temporario) selectedTypes.push('temporario', 'parcial', 'part-time');
        if (currentState.jobTypeFilter.estagio) selectedTypes.push('estagio');
        const typeParams = selectedTypes.length > 0 ? selectedTypes.join('&') : '';

        // Usamos isActuallyPopularJob em vez de currentState.isPopularJob
        if (isActuallyPopularJob) {
            // Para vagas populares
            if (normalizedLocation && normalizedJob) {
                // Ambos campos preenchidos
                url += `/portugal/${normalizedLocation}/${normalizedJob}`;
            } else if (normalizedJob) {
                // Apenas profissão
                url += `/portugal/${normalizedJob}`;
            } else if (normalizedLocation) {
                // Apenas localização
                url += `/portugal/${normalizedLocation}`;
            }

            // Adicionar filtros de tipo de trabalho se houver
            if (typeParams) {
                url += `?${typeParams}`;
            }
        } else if (!searchQuery.length && normalizedLocation) {
            url += `/portugal/${normalizedLocation}`;

            // Adicionar filtros de tipo de trabalho se houver
            if (typeParams) {
                url += `?${typeParams}`;
            }
        } else {
            // Para busca genérica
            url += '/ofertas';
            const params = new URLSearchParams();

            if (searchQuery) {
                params.append('q', searchQuery);
            }

            if (normalizedLocation) {
                params.append('filter_place', normalizedLocation);
            }

            // Adicionar parâmetros de tipo de trabalho
            if (selectedTypes.length > 0) {
                params.append('tipo', selectedTypes.join(','));
            }

            // Adicionar parâmetros apenas se houver algum
            const queryString = params.toString();
            if (queryString) {
                url += `?${queryString}`;
            }
        }

        if (locale !== 'pt') {
            setIsOpenModalEmail(true);
        } else {
            window.location.href = url;
        }

        // Fechar modais/popups abertos
        if (isDesktopPopupOpen) setIsDesktopPopupOpen(false);
        if (isModalOpen) handleCloseModal();

    }, [desktopState, mobileState, locationQuery, locale, isDesktopPopupOpen, isModalOpen]);
    const handleOpenModal = () => {
        setIsModalMounted(true);
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(() => {
            setIsModalOpen(true);
        });
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        document.body.style.overflow = '';
        setTimeout(() => {
            setIsModalMounted(false);
        }, 300);
    };

    // Handler for desktop popup
    const handleOpenDesktopPopup = () => {
        setIsDesktopPopupOpen(true);
    };

    return (
        <>
            {/* Adicionar estilos CSS para animações */}
            <style jsx global>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes scaleIn {
                    from { 
                        opacity: 0; 
                        transform: scale(0.95);
                    }
                    to { 
                        opacity: 1;
                        transform: scale(1);
                    }
                }
            `}</style>

            {isMobile ? (
                <MobileSearchTrigger
                    onClick={locale === "pt" ? handleOpenModal : () => setIsOpenModalEmail(true)}
                    t={t}
                />
            ) : (
                <DesktopSearchTrigger
                    onClick={locale === "pt" ? handleOpenDesktopPopup : () => setIsOpenModalEmail(true)}
                    t={t}
                />
            )}

            {/* Desktop Popup */}
            <SearchPopup
                isOpen={isDesktopPopupOpen && !isMobile}
                onClose={() => setIsDesktopPopupOpen(false)}
                currentState={desktopState}
                setCurrentState={setDesktopState}
                handleSubmit={handleSubmit}
                locationQuery={locationQuery}
                setLocationQuery={setLocationQuery}
                handleModalEmail={setIsOpenModalEmail}
            />

            {isOpenModalEmail && <ModalEmail isOpen={setIsOpenModalEmail} />}

            {/* Mobile Modal */}
            {isModalMounted && (
                <div
                    className={`fixed inset-0 z-50 transition-all duration-300 ease-in-out
                        ${isModalOpen ? 'opacity-100' : 'opacity-0'}`}
                >
                    {/* Overlay com blur */}
                    <div
                        className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300
                            ${isModalOpen ? 'opacity-100' : 'opacity-0'}`}
                        onClick={handleCloseModal}
                    />

                    {/* Conteúdo do Modal */}
                    <div
                        className={`relative w-full h-full bg-black transform transition-transform duration-300 ease-in-out
                            ${isModalOpen ? 'translate-y-0' : 'translate-y-full'}`}
                    >
                        <div className="flex h-20 mb-2 p-2 justify-between items-center">
                            <div className='w-11/12 flex justify-center'>
                                <span className='flex justify-center mr-[-9%] align-top w-full'>
                                    <Image
                                        src='/assets/logo.svg'
                                        alt='Logo'
                                        width={150}
                                        height={45}
                                        className='w-[150px]'
                                        priority
                                    />
                                </span>
                            </div>
                            <button
                                onClick={handleCloseModal}
                                className="text-white w-1/12 submit mt-2 h-full hover:bg-gray-800 rounded-lg transition-colors"
                            >
                                <IoClose size={24} />
                            </button>
                        </div>
                        <div className="p-4">
                            <SearchInput
                                isModal={true}
                                currentState={mobileState}
                                setCurrentState={setMobileState}
                                handleSubmit={handleSubmit}
                                locationQuery={locationQuery}
                                setLocationQuery={setLocationQuery}
                                handleModalEmail={setIsOpenModalEmail}
                            />
                        </div>
                        <div className='w-full mt-[10px] px-4'>
                            <JobSources />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SearchForm;