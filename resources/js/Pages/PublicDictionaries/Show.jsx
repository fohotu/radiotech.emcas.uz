
import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    BookOpen,
    ArrowRight,
    FileText,
    ArrowLeft,
    Search,
    X,
} from 'lucide-react';

import PublicLayout from '@/Layouts/PublicLayout';


export default function Show({ dictionary, terms, filters }) {

    const [search, setSearch] = useState(filters?.search ?? '');
    const [expandedTerms, setExpandedTerms] = useState([]);


    const handleReset = () => {
        setSearch('');
        router.get(
            route('dictionaries.show', dictionary.id),
            {},
            {
                preserveState: false,
                replace: true,
            }
        );
    }

    const toggleTerm = (id) => {
        setExpandedTerms((prev) =>
            prev.includes(id)
                ? prev.filter((termId) => termId !== id)
                : [...prev, id]
        );
    };

    return (
        <PublicLayout>
            <Head title={dictionary.title} />

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* Breadcrumb */}
                <div className="mb-6 text-sm text-slate-500">
                    <Link
                        href="/"
                        className="hover:text-blue-700"
                    >
                        Главная
                    </Link>

                    <span className="mx-2">/</span>

                    <Link
                        href={route('dictionaries.index')}
                        className="hover:text-blue-700"
                    >
                        Словари
                    </Link>

                    <span className="mx-2">/</span>

                    <span className="text-slate-800">
                        {dictionary.title}
                    </span>
                </div>

                {/* Dictionary Header */}
                <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">

                    <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                            <BookOpen size={28} />
                        </div>

                        <div className="min-w-0">
                            <span className="text-sm font-medium text-blue-700">
                                Словарь
                            </span>

                            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                                {dictionary.title}
                            </h1>

                            {dictionary.description && (
                                <p className="mt-3 text-sm leading-7 text-slate-500">
                                    {dictionary.description}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-5 border-t border-slate-100 pt-5 text-sm text-slate-500">

                        {dictionary.publisher && (
                            <div>
                                <span className="font-medium text-slate-700">
                                    Издатель:
                                </span>{' '}
                                {dictionary.publisher}
                            </div>
                        )}

                        {dictionary.identifier && (
                            <div>
                                <span className="font-medium text-slate-700">
                                    Идентификатор:
                                </span>{' '}
                                {dictionary.identifier}
                            </div>
                        )}

                        <div className="flex items-center gap-2">
                            <FileText size={16} />
                            Всего терминов: {terms.total}
                        </div>
                    </div>

                </div>

                {/* Terms Header */}
                <div className="mb-5 flex items-center justify-between gap-4">
                    <h2 className="text-xl font-bold text-slate-900">
                        Термины словаря
                    </h2>

                    <Link
                        href={route('dictionaries.index')}
                        className="flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
                    >
                        <ArrowLeft size={16} />
                        Все словари
                    </Link>
                </div>


                {/* Search */}
                <div className="mb-6">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();

                            router.get(
                                route('dictionaries.show', dictionary.id),
                                { search },
                                {
                                    preserveState: true,
                                    preserveScroll: true,
                                }
                            );
                        }}
                        className="flex flex-col gap-3 sm:flex-row"
                    >
                        <div className="relative flex-1">
                            <Search
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Поиск терминов и определений..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-10 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch('')}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                >
                                    <X size={18} />
                                </button>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="rounded-xl bg-blue-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            Найти
                        </button>


                         {filters.search && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="rounded-xl border border-slate-200 px-5 py-3 text-slate-600 transition hover:bg-slate-50"
                            >
                                Сбросить
                            </button>
                        )}

                            
                       
                    </form>
                </div>

                {/* Terms List */}
                <div className="space-y-3">
                    {terms.data.map((term) => {
                        const translation = term.translations?.find(
                            (item) => item.language_code === 'ru'
                        ) ?? term.translations?.[0];

                        const isExpanded = expandedTerms.includes(term.id);

                        return (
                            <div
                                key={term.id}
                                className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FileText size={18} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-semibold text-slate-900">
                                            {translation?.title || 'Без названия'}
                                        </h3>

                                        {term.definitions?.map((definition) => (
                                            <div
                                                key={definition.id}
                                                className="mt-2"
                                            >
                                                <p
                                                    className={`text-sm leading-7 text-slate-600 ${
                                                        !isExpanded ? 'line-clamp-3' : ''
                                                    }`}
                                                >
                                                    {definition.definition}
                                                </p>

                                                {definition.definition?.length > 180 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleTerm(term.id)}
                                                        className="mt-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
                                                    >
                                                        {isExpanded ? 'Свернуть' : 'Подробнее'}
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>       

                {/* Empty */}
                {terms.data.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
                        <FileText
                            size={36}
                            className="mx-auto mb-3 text-slate-300"
                        />

                        <p className="text-slate-500">
                            В этом словаре пока нет опубликованных терминов.
                        </p>
                    </div>
                )}

                {/* Pagination */}
                {terms.links.length > 3 && (
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                        {terms.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                preserveScroll
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                    link.active
                                        ? 'bg-blue-700 text-white'
                                        : link.url
                                            ? 'border border-slate-200 bg-white text-slate-600 hover:bg-blue-50'
                                            : 'border border-slate-100 text-slate-300'
                                }`}
                                onClick={(event) => {
                                    if (!link.url) event.preventDefault();
                                }}
                                dangerouslySetInnerHTML={{
                                    __html: link.label,
                                }}
                            />
                        ))}
                    </div>
                )}

            </div>
        </PublicLayout>
    );
}
