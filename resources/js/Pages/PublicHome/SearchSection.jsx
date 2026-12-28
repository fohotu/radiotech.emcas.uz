
import React from 'react';
import { Search } from 'lucide-react';

export default function SearchSection({
    query,
    setQuery,
    onSearch,
    popularQuery,
    t
}) {
    const popularQueries = [
        'Радиочастотный спектр',
        'Полоса частот',
        'ITU',
    ];

    return (
        <section
            id="search"
            className="relative overflow-hidden bg-white"
        >
            <div className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
            <div className="absolute -bottom-36 left-1/4 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                        {t?.search?.badge}
                        
                    </div>

                    <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                        Найдите нужный термин.

                        <span className="mt-2 block text-blue-700">
                            Изучите его значение.
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
                        Термины и определения в области радиосвязи,
                        радиочастотного спектра, телекоммуникаций
                        и стандартов ITU.
                    </p>

                    {/* Search input */}
                     <form
                            onSubmit={onSearch}
                            className="mx-auto mt-9 flex max-w-2xl items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60"
                        >
                                <Search
                                    className="ml-3 shrink-0 text-slate-400"
                                    size={22}
                                />
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            onSearch(e);
                                        }
                                    }}
                                    placeholder="1Введите термин, определение или аббревиатуру..."
                                    className="min-w-0 flex-1 border-0 bg-transparent py-3 text-sm outline-none focus:ring-0 sm:text-base"
                                />
                                {query && (
                                    <button
                                        type="button"
                                        onClick={() => setQuery('')}
                                        className="rounded-lg px-2 py-2 text-sm text-slate-400 hover:text-slate-700"
                                    >
                                        Очистить
                                    </button>
                                )}
                    </form>

                    {/* Popular queries */}
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
                        <span className="text-slate-400">
                            Популярные запросы:
                        </span>

                        {popularQueries.map((term) => (
                            <button
                                type="button"
                                key={term}
                                onClick={() => {
                                    setQuery(term)
                                    popularQuery(term)
                                }}
                                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-600 transition hover:border-blue-200 hover:text-blue-700"
                            >
                                {term}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
