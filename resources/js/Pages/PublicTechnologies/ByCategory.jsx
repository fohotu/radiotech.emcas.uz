
import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Layers3,
    FolderOpen,
    X,
    FileText,
} from 'lucide-react';

import PublicLayout from '@/Layouts/PublicLayout';

export default function ByCategory({
    category,
    technologies,
    categories,
}) {
    const [selectedTechnology, setSelectedTechnology] = useState(null);
    const technologyList = technologies.data;

    const locale = 'ru';

    const getTranslation = (translations) => {
        return translations?.find(
            (item) => item.language_code === locale
        ) ?? translations?.[0];
    };


    const categoryTranslation = category
    ? getTranslation(category.translations)
    : null;

    const categoryName = categoryTranslation?.name || 'Все технологии';

    return (
        <PublicLayout>
            <Head title={categoryName || 'Technologies'} />

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* Breadcrumb */}
                <div className="mb-6 text-sm text-slate-500">
                    <Link href="/" className="hover:text-blue-700">
                        Главная
                    </Link>

                    <span className="mx-2">/</span>

                    <span className="text-slate-800">
                        {categoryName}
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

                    {/* Main content */}
                    <main className="lg:col-span-9">

                        <div className="mb-7">
                            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-700">
                                <Layers3 size={18} />
                                Каталог технологий
                            </div>

                            <h1 className="text-3xl font-bold text-slate-900">
                                {categoryName}
                            </h1>

                            <p className="mt-2 text-sm text-slate-500">
                                Технологии данной категории: {technologies.total}
                            </p>
                        </div>

                        {/* Technologies */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            {technologyList.map((technology) => {
                                const translation = getTranslation(
                                    technology.translations
                                );

                                return (
                                    <button
                                        type="button"
                                        key={technology.id}
                                        onClick={() => setSelectedTechnology(technology)}
                                        className="group w-full rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-200 hover:shadow-lg"
                                    >
                                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                            <FolderOpen size={21} />
                                        </div>

                                        <h2 className="text-lg font-semibold text-slate-900">
                                            {translation?.name}
                                        </h2>

                                        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                                            {translation?.description}
                                        </p>

                                        <div className="mt-4 cursor-pointer flex items-center gap-2 text-sm font-medium text-blue-700">
                                            Подробнее 
                                            <ArrowRight
                                                size={16}
                                                className="transition group-hover:translate-x-1"
                                            />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {technologies.links.length > 3 && (
                            <div className="mt-8 flex flex-wrap justify-center gap-2">
                                {technologies.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        preserveScroll
                                        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                            link.active
                                                ? 'bg-blue-700 text-white'
                                                : link.url
                                                    ? 'border border-slate-200 bg-white text-slate-600 hover:bg-blue-50'
                                                    : 'cursor-not-allowed border border-slate-100 text-slate-300'
                                        }`}
                                        onClick={(event) => {
                                            if (!link.url) event.preventDefault();
                                        }}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}

                        {technologyList.length === 0 && (
                            <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
                                <p className="text-slate-500">
                                    В этой категории пока нет технологий.
                                </p>
                            </div>
                        )}
                    </main>

                    {/* Right sidebar */}
                    <aside className="lg:col-span-3">
                        <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-5">

                            <h2 className="mb-4 text-lg font-bold text-slate-900">
                                Другие категории
                            </h2>

                            <div className="space-y-1">
                                {categories.map((item) => {
                                    const translation = getTranslation(
                                        item.translations
                                    );

                                    return (
                                        <Link
                                            key={item.id}
                                            href={route(
                                                'technologies.category',
                                                item.id
                                            )}
                                            className="group flex items-center justify-between rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                                        >
                                            <span>{translation?.name}</span>

                                            <ArrowRight
                                                size={16}
                                                className="shrink-0 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                                            />
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Technology modal */}
            {selectedTechnology && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedTechnology(null)}
                >
                    <div
                        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {(() => {
                            const translation = getTranslation(
                                selectedTechnology.translations
                            );

                            return (
                                <>
                                    <div className="mb-6 flex items-start justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                                <FileText size={23} />
                                            </div>

                                            <div>
                                                <span className="text-xs font-medium uppercase tracking-wider text-blue-700">
                                                    Технология
                                                </span>

                                                <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                                                    {translation?.name}
                                                </h2>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setSelectedTechnology(null)}
                                            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                                            aria-label="Закрыть"
                                        >
                                            <X size={22} />
                                        </button>
                                    </div>

                                    <div className="border-t border-slate-100 pt-6">
                                        <h3 className="mb-3 text-sm font-semibold text-slate-700">
                                            Описание
                                        </h3>

                                        <div className="whitespace-pre-line text-sm leading-7 text-slate-600">
                                            {translation?.description || 'Описание отсутствует.'}
                                        </div>
                                    </div>

                                    <div className="mt-8 flex justify-end border-t border-slate-100 pt-5">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedTechnology(null)}
                                            className="rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                                        >
                                            Закрыть
                                        </button>
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                </div>
            )}
        </PublicLayout>
    );
}
