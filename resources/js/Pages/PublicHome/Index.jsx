
import React, { useMemo, useState } from 'react';
import { Head, router,usePage } from '@inertiajs/react';


import PublicLayout from '@/Layouts/PublicLayout';

import SearchSection from './SearchSection';
import StatsSection from './StatsSection';
import CategoriesSection from './CategoriesSection';
import CatalogSection from './CatalogSection';
import TermModal from './TermModal';
import AboutSection from './AboutSection';

export default function Index({
    stats,
    terms,
    recentTerms,
    categories,
    filters,
}) {
    const [query, setQuery] = useState(filters?.search ?? '');
    const [category, setCategory] = useState('Все категории');
    const [language, setLanguage] = useState('Все языки');
    const [selectedTerm, setSelectedTerm] = useState(null);

    
    const { props } = usePage();
    const t = props.translations;


    // Поиск выполняется на сервере, поскольку используется пагинация.
    const handleSearch1 = (value = query) => {
        router.get(
            window.location.pathname,
            {
                search: value || undefined,
                category: category !== 'Все категории' ? category : undefined,
                language: language !== 'Все языки' ? language : undefined,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };


    const handleSearch = (event) => {
        event.preventDefault();

        if (!query.trim()) return;

        router.get('/search', {
            search: query.trim(),
        });
    };

    const popularQuery = (searchQuery = query) => {
        if (!searchQuery.trim()) return;

        router.get('/search', {
            search: searchQuery.trim(),
        });
        
    };

    const handleCategoryChange = (value) => {
        setCategory(value);

        router.get(
            window.location.pathname,
            {
                search: query || undefined,
                category: value !== 'Все категории' ? value : undefined,
                language: language !== 'Все языки' ? language : undefined,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    const handleLanguageChange = (value) => {
        setLanguage(value);

        router.get(
            window.location.pathname,
            {
                search: query || undefined,
                category: category !== 'Все категории' ? category : undefined,
                language: value !== 'Все языки' ? value : undefined,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    const resetFilters = () => {
        setQuery('');
        setCategory('Все категории');
        setLanguage('Все языки');

        router.get(
            window.location.pathname,
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    return (
        <PublicLayout>
            <Head title="RadioTerm — Терминологическая система" />

            {/* Search */}
            <SearchSection
                query={query}
                setQuery={setQuery}
                onSearch={handleSearch}
                popularQuery={popularQuery}
                t={t}
            />

            {/* Statistics */}
            <StatsSection stats={stats} />

            {/* Categories */}
            <CategoriesSection
                categories={categories}
                selectedCategory={category}
                setCategory={handleCategoryChange}
            />
            {/* Catalog */}
            <CatalogSection
                terms={terms.data}
                pagination={terms}
                filteredTerms={terms.data}
                category={category}
                setCategory={handleCategoryChange}
                language={language}
                setLanguage={handleLanguageChange}
                onOpenTerm={setSelectedTerm}
                onReset={resetFilters}
            />
                
            {/* About */}
            <AboutSection />

            {/* Term details */}
           
            <TermModal
                term={selectedTerm}
                language={filters.language}
                onClose={() => setSelectedTerm(null)}
            />
        </PublicLayout>
    );
}
