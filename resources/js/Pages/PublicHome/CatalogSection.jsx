
import React from 'react';
import { Link } from '@inertiajs/react';

import {
    FileText,
    Clock3,
    ChevronRight,
    Search,
} from 'lucide-react';

export default function CatalogSection({
    pagination,
    language = 'ru',
    setLanguage,
    onOpenTerm,
    onReset,
}) {
    const terms = pagination?.data ?? [];

    const paginationLabel = (label) => {
        return label
            .replace('&laquo; Previous', 'Назад')
            .replace('Next &raquo;', 'Вперёд');
    };

    const formatDate = (date) => {
        if (!date) return '—';

        return new Date(date).toLocaleDateString(
            language === 'uz' ? 'uz-UZ' :
            language === 'en' ? 'en-GB' : 'ru-RU'
        );
    };

    return (
        <section
            id="catalog"
            className="border-y border-slate-200 bg-white"
        >
            <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">

                {/* Header */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-sm font-semibold text-blue-700">
                            Терминологическая база
                        </p>

                        <h2 className="mt-1 text-2xl font-bold text-slate-900">
                            Термины и определения
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Ищите определения и проверяйте первоисточники
                        </p>
                    </div>

                    {/* Language filter */}
                    <select
                        value={language}
                        onChange={(event) => setLanguage(event.target.value)}
                        className="rounded-lg border-slate-200 bg-white text-sm text-slate-700 focus:border-blue-500 focus:ring-blue-500"
                    >
                        <option value="ru">Русский</option>
                        <option value="en">English</option>
                        <option value="uz">O‘zbekcha</option>
                    </select>
                </div>

                {/* Terms */}
                <div className="mt-6 grid gap-4 lg:grid-cols-2">
                    {terms.map((item) => {
                        const translation = item.translations?.[0];
                        const definition = item.definitions?.[0];

                        const source = definition?.source_edition?.source;

                        return (
                            <article
                                key={item.id}
                                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md sm:p-6"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                                            ID: {item.id}
                                        </span>

                                        <h3 className="mt-2 text-lg font-bold leading-7 text-slate-900">
                                            {translation?.title ?? 'Без названия'}
                                        </h3>
                                    </div>

                                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                        Опубликовано
                                    </span>
                                </div>

                                <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                                    {definition?.definition
                                        ?? translation?.description
                                        ?? 'Определение отсутствует'}
                                </p>

                                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                                    <span className="inline-flex items-center gap-1.5">
                                        <FileText size={14} />
                                        {source?.title ?? 'Источник не указан'}
                                    </span>

                                    <span className="inline-flex items-center gap-1.5">
                                        <Clock3 size={14} />
                                        {formatDate(item.updated_at)}
                                    </span>
                                </div>

                                {definition?.page_reference && (
                                    <p className="mt-2 text-xs text-slate-500">
                                        Страница: {definition.page_reference}
                                    </p>
                                )}

                                <button
                                    type="button"
                                    onClick={() => onOpenTerm(item)}
                                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
                                >
                                    Полное определение
                                    <ChevronRight size={17} />
                                </button>
                            </article>
                        );
                    })}
                </div>

                {/* Empty state */}
                {terms.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
                        <Search
                            className="mx-auto text-slate-300"
                            size={36}
                        />

                        <h3 className="mt-3 font-semibold text-slate-800">
                            Термины не найдены
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Попробуйте изменить поисковый запрос.
                        </p>

                        <button
                            type="button"
                            onClick={onReset}
                            className="mt-4 text-sm font-semibold text-blue-700"
                        >
                            Сбросить фильтры
                        </button>
                    </div>
                )}

                {/* Pagination info */}
                {pagination && pagination.total > 0 && (
                    <>
                        <div className="mt-6 text-sm text-slate-500">
                            Показано{' '}
                            <span className="font-semibold text-slate-800">
                                {pagination.from}–{pagination.to}
                            </span>
                            {' '}из{' '}
                            <span className="font-semibold text-slate-800">
                                {pagination.total}
                            </span>
                            {' '}терминов
                        </div>

                        {/* Pagination links */}
                        <div className="mt-5 flex flex-wrap items-center justify-center gap-1">
                            {pagination.links.map((link, index) => (
                                <React.Fragment key={index}>
                                    {link.url ? (
                                        <Link
                                            href={link.url}
                                            preserveState
                                            preserveScroll
                                            className={`min-w-10 rounded-lg px-3 py-2 text-center text-sm font-medium transition ${
                                                link.active
                                                    ? 'bg-blue-700 text-white'
                                                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                            }`}
                                        >
                                            {paginationLabel(link.label)}
                                        </Link>
                                    ) : (
                                        <span className="min-w-10 cursor-not-allowed rounded-lg px-3 py-2 text-center text-sm text-slate-300">
                                            {paginationLabel(link.label)}
                                        </span>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
