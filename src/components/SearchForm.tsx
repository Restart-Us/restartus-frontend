"use client"
import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { IoSearch, IoLocation, IoClose } from "react-icons/io5";
import JobSources from './JobSources';
import { portugueseCities } from '@/lib/utils';
import { useLocale, useTranslations } from 'next-intl';
import ModalEmail from './ModalEmail';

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

interface SearchInputProps {
    isModal?: boolean;
    currentState: {
        searchQuery: string;
        locationQuery: string;
        isPopularJob: boolean;
    };
    setCurrentState: React.Dispatch<React.SetStateAction<{
        searchQuery: string;
        locationQuery: string;
        isPopularJob: boolean;
    }>>;
    handleSubmit: (e: React.FormEvent, isModalForm?: boolean) => void;
    locationQuery: string;
    setLocationQuery: React.Dispatch<React.SetStateAction<string>>;
}

const SearchInput = memo(({
    isModal = false,
    currentState,
    setCurrentState,
    handleSubmit,
    locationQuery,
    setLocationQuery,
}: SearchInputProps) => {
    const modalInputRef = useRef<HTMLInputElement>(null);
    const locationRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);
    const [filteredCities, setFilteredCities] = useState<string[]>([]);
    const [jobSuggestions, setJobSuggestions] = useState<JobSuggestion[]>([]);
    const [isLocationDropdownVisible, setIsLocationDropdownVisible] = useState(false);
    const [isJobDropdownVisible, setIsJobDropdownVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [locale, t] = [useLocale(), useTranslations('searchForm')];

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

    const handleInputChange = useCallback((field: keyof typeof currentState) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        setCurrentState(prev => ({
            ...prev,
            [field]: value,
            isPopularJob: jobSuggestions.length > 0 && (jobSuggestions.map(value => value.title.toLowerCase())).includes(value.toLowerCase())
        }));

        if (field === 'searchQuery' && value.length >= 2) {
            debouncedFetchJobData(value);
        } else if (field === 'searchQuery') {
            setJobSuggestions([]);
            setIsJobDropdownVisible(false);
        }
    }, [setCurrentState, debouncedFetchJobData]);

    const filterCities = useCallback((searchText: string) => {
        const searchLower = searchText.toLowerCase();
        const isRemoteSearch = remoteTerms.some(term => term.includes(searchLower));

        const filtered = portugueseCities.filter(city =>
            city.toLowerCase().includes(searchLower)
        );

        if (isRemoteSearch) {
            return ['Remoto', ...filtered];
        }
        return filtered;
    }, []);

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
    }, []);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            setIsLocationDropdownVisible(false);
            setIsJobDropdownVisible(false);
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

    return (
        <form onSubmit={(e) => handleSubmit(e, isModal)} className="w-full max-w-6xl mx-auto px-1">
            <div className={`rounded-xl bg-transparent ${!isModal && 'bg-white'}`}>
                <div className="flex md:flex-row flex-col">
                    <div className="flex1 md:w-[65%] flex items-center gap-3 px-4 py-3 bg-white rounded-xl md:rounded-l-xl md:rounded-r-none">
                        <IoSearch className="text-gray-400 min-w-5" size={20} />
                        <div className="w-full relative" ref={searchRef}>
                            <input
                                ref={isModal ? modalInputRef : null}
                                type="text"
                                id='search-form-input'
                                value={currentState.searchQuery}
                                onChange={handleInputChange('searchQuery')}
                                required
                                className="w-full text-base text-gray-700 bg-transparent placeholder-gray-500 focus:outline-none"
                                placeholder={t("placeholder")}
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

                    <div className="hidden md:block w-[2px] bg-gray-200 h-auto" />

                    <div className="flex1 md:w-[45%] relative flex items-center gap-3 px-4 py-3 bg-white mt-2.5 md:mt-0 rounded-xl md:rounded-none relative">
                        <IoLocation className="text-gray-500 min-w-5" size={20} />
                        <div className="w-full" ref={locationRef}>
                            <input
                                type="text"
                                value={locationQuery}
                                onChange={handleLocationChange}
                                className="w-full text-base text-gray-700 bg-transparent placeholder-gray-500 focus:outline-none"
                                placeholder={t('locationPlaceholder')}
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

                    <button
                        type="submit"
                        className={`hidden ${locale === 'pt' && 'submit'} md:block bg-[#ffca2c] text-black font-bold px-8 py-3.5 rounded-r-xl whitespace-nowrap hover:bg-[#ffd75e] transition-colors`}
                    >
                        {t("searchButton")}
                    </button>
                </div>
            </div>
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

const SearchForm = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [locationQuery, setLocationQuery] = useState('');
    const [isModalMounted, setIsModalMounted] = useState(false);
    const [desktopState, setDesktopState] = useState({
        searchQuery: '',
        locationQuery: '',
        isPopularJob: false
    });
    const [mobileState, setMobileState] = useState({
        searchQuery: '',
        locationQuery: '',
        isPopularJob: false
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
        const normalizedLocation = locationQuery ? normalizePlaceName(locationQuery) : '';
        const normalizedJob = currentState.searchQuery ? normalizeJobTitle(currentState.searchQuery) : '';

        // Build the URL based on state information
        let url = 'https://restartus.org/emprego';

        if (currentState.isPopularJob) {
            // For jobs from the suggestion list
            if (normalizedLocation && normalizedJob) {
                // Both fields filled
                url += `/portugal/${normalizedLocation}/${normalizedJob}`;
            } else if (normalizedJob) {
                // Only profession
                url += `/portugal/${normalizedJob}`;
            } else if (normalizedLocation) {
                // Only location
                url += `/portugal/${normalizedLocation}`;
            }
        } else if (!currentState.searchQuery.length && normalizedLocation) {
            url += `/portugal/${normalizedLocation}`;
        } else {
            // For generic search
            url += '/ofertas';
            const params = new URLSearchParams();

            if (currentState.searchQuery) {
                params.append('q', currentState.searchQuery);
            }

            if (normalizedLocation) {
                params.append('filter_place', normalizedLocation);
            }

            // Add parameters only if there are any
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
    }, [desktopState, mobileState, locationQuery, locale]);

    const MobileSearchTrigger = memo(() => {
        return <div
            className="w-full cursor-pointer px-1"
            onClick={() => locale === "pt" ? handleOpenModal() : setIsOpenModalEmail(true)}
        >
            <div className="rounded-xl bg-transparent">
                <div className="flex items-center gap-3 px-4 py-3.5 bg-white rounded-[50px]">
                    <IoSearch className="text-gray-500 min-w-5" size={20} />
                    <div className={`text-gray-500 ${locale === 'pt' ? "text-[1.12rem]" : "text-[1rem] whitespace-nowrap text-ellipsis overflow-hidden"} leading-6 `}>{t('placeholder')}</div>
                </div>
            </div>
        </div>

    });

    MobileSearchTrigger.displayName = 'MobileSearchTrigger';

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

    useEffect(() => {
        if (isModalOpen) {
            setTimeout(() => {
                document.getElementById('search-form-input')?.focus();
            }, 100);

        }

    }, [isModalOpen]);

    return (
        <>
            {isMobile ? <MobileSearchTrigger /> : (
                <SearchInput
                    isModal={false}
                    currentState={desktopState}
                    setCurrentState={setDesktopState}
                    handleSubmit={handleSubmit}
                    locationQuery={locationQuery}
                    setLocationQuery={setLocationQuery}
                />
            )}
            {isOpenModalEmail && <ModalEmail isOpen={setIsOpenModalEmail} />}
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
                                    <img className='w-[150px]' src='./assets/logo.svg' alt="Logo" />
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