
import React from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    BookOpen,
    ArrowRight,
    FileText,
    Library,
} from 'lucide-react';

import PublicLayout from '@/Layouts/PublicLayout';

export default function Index({ dictionaries }) {
    return (
        <PublicLayout>
            <Head title="Словари" />

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-8">
                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-700">
                        <Library size={18} />
                        Библиотека
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Словари
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Каталог словарей и нормативных источников терминологии.
                    </p>
                </div>

                {/* Dictionaries */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    {dictionaries.data.map((dictionary) => (
                        <Link
                            key={dictionary.id}
                            href={route('dictionaries.show', dictionary.id)}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg"
                        >
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <BookOpen size={24} />
                            </div>

                            <h2 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700">
                                {dictionary.title}
                            </h2>

                            {dictionary.description && (
                                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                                    {dictionary.description}
                                </p>
                            )}

                            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <FileText size={16} />
                                    {dictionary.terms_count ?? 0} терминов
                                </div>

                                <ArrowRight
                                    size={18}
                                    className="text-blue-700 transition group-hover:translate-x-1"
                                />
                            </div>
                        </Link>
                    ))}

                </div>

                {/* Empty */}
                {dictionaries.data.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
                        <BookOpen
                            size={36}
                            className="mx-auto mb-3 text-slate-300"
                        />

                        <p className="text-slate-500">
                            Словари пока отсутствуют.
                        </p>
                    </div>
                )}

                {/* Pagination */}
                {dictionaries.links.length > 3 && (
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                        {dictionaries.links.map((link, index) => (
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
