
import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    Search, BookOpen, Eye, Bookmark,
    Languages, ArrowUpRight, Clock3,
    Cpu, History, Star
} from 'lucide-react';

import AdminLayout from '@/Layouts/AdminLayout';

const number = (value) =>
    new Intl.NumberFormat('ru-RU').format(value ?? 0);

function StatCard({ title, value, icon: Icon, color }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-slate-900">
                        {number(value)}
                    </p>
                </div>

                <div className={`rounded-xl p-3 ${color}`}>
                    <Icon size={21} />
                </div>
            </div>
        </div>
    );
}

export default function Dashboard({
    stats = {},
    recentTerms = [],
    popularTerms = [],
    savedTerms = [],
}) {
    const { props } = usePage();
    const t = props.translations ?? {};

    const cards = [
        {
            title: 'Кўрилган терминлар',
            value: stats.viewed,
            icon: Eye,
            color: 'bg-blue-50 text-blue-600',
        },
        {
            title: 'Сақланган терминлар',
            value: stats.saved,
            icon: Bookmark,
            color: 'bg-amber-50 text-amber-600',
        },
        {
            title: 'Мавжуд тиллар',
            value: stats.languages,
            icon: Languages,
            color: 'bg-emerald-50 text-emerald-600',
        },
        {
            title: 'Технологиялар',
            value: stats.technologies,
            icon: Cpu,
            color: 'bg-violet-50 text-violet-600',
        },
    ];

    return (
        <AdminLayout title={t.dashboard_title || 'My Dashboard'}
            termCount={stats.viewed ?? 0}>

            <div className="space-y-7">

                {/* WELCOME */}
                <div>
                    <p className="text-sm text-slate-500">
                        Personal Workspace
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-slate-900">
                        Хуш келибсиз!
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        RadioTerm терминология тизимида керакли терминларни топинг ва ўрганинг.
                    </p>
                </div>

                {/* SEARCH */}
                <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 shadow-sm sm:p-8">
                    <h3 className="text-xl font-bold text-white">
                        Керакли терминни қидиринг
                    </h3>

                    <p className="mt-2 text-sm text-indigo-100">
                        Радиочастота терминологияси бўйича қидирув.
                    </p>

                    <form action="/search" method="GET"
                        className="mt-5 flex flex-col gap-2 sm:flex-row">

                        <div className="flex flex-1 items-center gap-3 rounded-xl bg-white px-4 py-3">
                            <Search size={19} className="text-slate-400" />

                            <input
                                type="text"
                                name="search"
                                placeholder="Термин номини киритинг..."
                                className="w-full border-0 bg-transparent text-sm text-slate-800 outline-none focus:ring-0"
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                        >
                            Қидириш
                        </button>
                    </form>
                </div>

                {/* STATISTICS */}
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map(card => (
                        <StatCard key={card.title} {...card} />
                    ))}
                </section>

                {/* QUICK LINKS */}
                <section className="grid gap-5 md:grid-cols-3">

                    <Link
                        href="/search"
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
                    >
                        <Search className="text-indigo-600" size={24} />

                        <h3 className="mt-4 font-semibold text-slate-900">
                            Термин қидириш
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Барча терминлар бўйича қидирув
                        </p>

                        <ArrowUpRight className="mt-4 text-slate-400" size={18} />
                    </Link>

                    <Link
                        href="/technologies"
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
                    >
                        <Cpu className="text-violet-600" size={24} />

                        <h3 className="mt-4 font-semibold text-slate-900">
                            Технологиялар
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Технологиялар рўйхати
                        </p>

                        <ArrowUpRight className="mt-4 text-slate-400" size={18} />
                    </Link>

                    <Link
                        href="/dictionaries"
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
                    >
                        <BookOpen className="text-emerald-600" size={24} />

                        <h3 className="mt-4 font-semibold text-slate-900">
                            Луғатлар
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Луғатлар ва терминлар
                        </p>

                        <ArrowUpRight className="mt-4 text-slate-400" size={18} />
                    </Link>

                </section>

                {/* RECENT AND SAVED */}
                <section className="grid gap-5 xl:grid-cols-2">

                    {/* RECENT TERMS */}
                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                            <div>
                                <h3 className="font-semibold text-slate-900">
                                    Охирги кўрилган терминлар
                                </h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    Сизнинг охирги фаолиятингиз
                                </p>
                            </div>

                            <History size={19} className="text-indigo-500" />
                        </div>

                        <div className="divide-y divide-slate-100">
                            {recentTerms.length ? recentTerms.map(term => (
                                <div key={term.id}
                                    className="flex items-center justify-between gap-3 px-5 py-4">

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-slate-800">
                                            {term.title}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-400">
                                            {term.language}
                                        </p>
                                    </div>

                                    <span className="shrink-0 text-xs text-slate-400">
                                        {term.date}
                                    </span>
                                </div>
                            )) : (
                                <p className="px-5 py-10 text-center text-sm text-slate-400">
                                    Ҳозирча кўрилган терминлар йўқ
                                </p>
                            )}
                        </div>
                    </div>

                    {/* SAVED TERMS */}
                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                            <div>
                                <h3 className="font-semibold text-slate-900">
                                    Сақланган терминлар
                                </h3>

                                <p className="mt-1 text-xs text-slate-400">
                                    Сиз учун муҳим терминлар
                                </p>
                            </div>

                            <Bookmark size={19} className="text-amber-500" />
                        </div>

                        <div className="divide-y divide-slate-100">
                            {savedTerms.length ? savedTerms.map(term => (
                                <div key={term.id}
                                    className="flex items-center gap-3 px-5 py-4">

                                    <Star size={17} className="shrink-0 text-amber-500" />

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-slate-800">
                                            {term.title}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-400">
                                            {term.language}
                                        </p>
                                    </div>
                                </div>
                            )) : (
                                <p className="px-5 py-10 text-center text-sm text-slate-400">
                                    Сақланган терминлар йўқ
                                </p>
                            )}
                        </div>
                    </div>

                </section>

                {/* POPULAR TERMS */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-slate-900">
                                Машҳур терминлар
                            </h3>
                            <p className="mt-1 text-xs text-slate-400">
                                Кўп қидириладиган терминлар
                            </p>
                        </div>

                        <TrendingUpIcon />
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {popularTerms.map((term, index) => (
                            <div key={term.id ?? index}
                                className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs text-slate-400">
                                    #{index + 1}
                                </p>

                                <p className="mt-2 font-semibold text-slate-800">
                                    {term.title}
                                </p>

                                <p className="mt-2 text-xs text-slate-400">
                                    {number(term.views)} кўриш
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="pb-3 pt-1 text-center text-xs text-slate-400">
                    RadioTerm
                </footer>

            </div>
        </AdminLayout>
    );
}

function TrendingUpIcon() {
    return <Clock3 size={19} className="text-indigo-500" />;
}
