
import React,{useState} from 'react';
import { Head, router } from '@inertiajs/react';
import { Search, ArrowLeft, BookOpen } from 'lucide-react';

import PublicLayout from '@/Layouts/PublicLayout';
import TermModal from './TermModal';

export default function Index({ terms, filters }) {

    const [selectedTerm, setSelectedTerm] = useState(null);

    const handleSearch = (e) => {
        e.preventDefault();

        const data = new FormData(e.target);

        router.get('/search', {
            search: data.get('search'),
            language: data.get('language'),
        }, {
            preserveState: true,
            replace: true,
        });
    };


    const handleReset = () => {
        router.get('/search', {}, {
            preserveState: false,
            replace: true,
        });
    };

    return (
        <PublicLayout>
            <Head title="Поиск терминов" />

            <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">

                {/* Header */}
                <div className="mb-8">
                    <a
                        href="/"
                        className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-700"
                    >
                        <ArrowLeft size={16} />
                        На главную
                    </a>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Поиск терминов
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Поиск терминов по названию и определению
                    </p>
                </div>

                {/* Search */}
                <form
                    onSubmit={handleSearch}
                    className="mb-8 flex flex-col gap-3 sm:flex-row"
                >
                    <div className="relative flex-1">
                        <Search
                            size={20}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            name="search"
                            defaultValue={filters.search}
                            placeholder="Введите название или определение..."
                            className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <select
                        name="language"
                        defaultValue={filters.language}
                        className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    >
                        <option value="ru">Русский</option>
                        <option value="uz">O'zbekcha</option>
                        <option value="en">English</option>
                    </select>

                    <button
                        type="submit"
                        className="rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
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

                {/* Results */}
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-semibold text-slate-800">
                        Результаты поиска
                    </h2>

                    <span className="text-sm text-slate-500">
                        Найдено: {terms.total}
                    </span>
                </div>

                <div className="space-y-3">
                    {terms.data.length > 0 ? (
                        terms.data.map((term) => {
                            const translation = term.translations?.[0];

                            return (
                                <div
                                    key={term.id}
                                    className="cursor-pointer rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm"
                                    onClick={()=>setSelectedTerm(term)}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
                                            <BookOpen size={20} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-semibold text-slate-900">
                                                {translation?.title}
                                            </h3>

                                            {term.definitions?.[0]?.definition && (
                                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                                    {term.definitions[0].definition}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="rounded-xl border border-dashed border-slate-300 py-16 text-center">
                            <Search className="mx-auto mb-3 text-slate-400" size={32} />

                            <p className="font-medium text-slate-700">
                                Термины не найдены
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Попробуйте изменить поисковый запрос
                            </p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {terms.links?.length > 3 && (
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                        {terms.links.map((link, index) => (
                            <button
                                key={index}
                                disabled={!link.url}
                                onClick={() => router.visit(link.url, {
                                    preserveScroll: true,
                                })}
                                dangerouslySetInnerHTML={{
                                    __html: link.label,
                                }}
                                className={`rounded-lg border px-4 py-2 text-sm ${
                                    link.active
                                        ? 'border-blue-700 bg-blue-700 text-white'
                                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                } disabled:cursor-not-allowed disabled:opacity-40`}
                            />
                        ))}
                    </div>
                )}

            </section>

             <TermModal
                term={selectedTerm}
                language={filters.language}
                onClose={() => setSelectedTerm(null)}
            />    

        </PublicLayout>
    );
}
