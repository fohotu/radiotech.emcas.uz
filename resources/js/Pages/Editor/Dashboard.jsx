
import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    BookOpen, Languages, Clock3, FileCheck,
    Plus, ArrowUpRight, CircleCheck,
    AlertCircle, FileText, Pencil
} from 'lucide-react';

import AdminLayout from '@/Layouts/AdminLayout';

const number = (value) =>
    new Intl.NumberFormat('ru-RU').format(value ?? 0);

function StatCard({ title, value, icon: Icon, color }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">{title}</p>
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
    pendingTerms = [],
    recentActivity = [],
}) {
    const { props } = usePage();
    const t = props.translations ?? {};

    const cards = [
        {
            title: 'Менинг терминларим',
            value: stats.myTerms,
            icon: BookOpen,
            color: 'bg-indigo-50 text-indigo-600',
        },
        {
            title: 'Черновиклар',
            value: stats.drafts,
            icon: FileText,
            color: 'bg-amber-50 text-amber-600',
        },
        {
            title: 'Текширувда',
            value: stats.pending,
            icon: Clock3,
            color: 'bg-blue-50 text-blue-600',
        },
        {
            title: 'Таржималар',
            value: stats.translations,
            icon: Languages,
            color: 'bg-emerald-50 text-emerald-600',
        },
    ];

    return (
        <AdminLayout title={t.dashboard_title || 'Editor Dashboard'}
            termCount={stats.myTerms ?? 0}>

            <div className="space-y-7">

                {/* WELCOME */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-sm text-slate-500">
                            Editor Workspace
                        </p>
                        <h2 className="mt-1 text-2xl font-bold text-slate-900">
                            Хуш келибсиз!
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Терминлар ва таржималарни бошқариш панели.
                        </p>
                    </div>

                    <Link
                        href="/editor/terms/create"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        <Plus size={17} />
                        Термин қўшиш
                    </Link>
                </div>

                {/* STATISTICS */}
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map(card => (
                        <StatCard key={card.title} {...card} />
                    ))}
                </section>

                {/* QUICK ACTIONS */}
                <section className="grid gap-5 md:grid-cols-3">

                    <Link
                        href="/editor/terms"
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
                    >
                        <BookOpen className="text-indigo-600" size={24} />
                        <h3 className="mt-4 font-semibold text-slate-900">
                            Терминлар
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Терминларни кўриш ва таҳрирлаш
                        </p>
                        <ArrowUpRight className="mt-4 text-slate-400" size={18} />
                    </Link>

                    <Link
                        href="/editor/translations"
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
                    >
                        <Languages className="text-emerald-600" size={24} />
                        <h3 className="mt-4 font-semibold text-slate-900">
                            Таржималар
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Терминлар таржималарини бошқариш
                        </p>
                        <ArrowUpRight className="mt-4 text-slate-400" size={18} />
                    </Link>

                    <Link
                        href="/editor/pending"
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
                    >
                        <FileCheck className="text-blue-600" size={24} />
                        <h3 className="mt-4 font-semibold text-slate-900">
                            Текширув
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Текширувдаги материаллар
                        </p>
                        <ArrowUpRight className="mt-4 text-slate-400" size={18} />
                    </Link>

                </section>

                {/* RECENT TERMS */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <div>
                            <h3 className="font-semibold text-slate-900">
                                Сўнгги терминлар
                            </h3>
                            <p className="mt-1 text-xs text-slate-400">
                                Сиз томонингиздан киритилган терминлар
                            </p>
                        </div>

                        <Link href="/editor/terms"
                            className="text-xs font-semibold text-indigo-600">
                            Барчаси <ArrowUpRight size={13} className="inline" />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs text-slate-400">
                                <tr>
                                    <th className="px-5 py-3">Термин</th>
                                    <th className="px-5 py-3">Тил</th>
                                    <th className="px-5 py-3">Статус</th>
                                    <th className="px-5 py-3">Сана</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {recentTerms.length ? recentTerms.map(term => (
                                    <tr key={term.id}>
                                        <td className="px-5 py-4 font-semibold">
                                            {term.title}
                                        </td>
                                        <td className="px-5 py-4">
                                            {term.language}
                                        </td>
                                        <td className="px-5 py-4">
                                            {term.status}
                                        </td>
                                        <td className="px-5 py-4 text-xs text-slate-400">
                                            {term.date}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="px-5 py-10 text-center text-slate-400">
                                            Ҳозирча маълумот йўқ
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* PENDING AND ACTIVITY */}
                <section className="grid gap-5 lg:grid-cols-2">

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="text-amber-500" size={20} />
                            <h3 className="font-semibold text-slate-900">
                                Текширувдаги терминлар
                            </h3>
                        </div>

                        <div className="mt-5 space-y-3">
                            {pendingTerms.length ? pendingTerms.map(term => (
                                <div key={term.id}
                                    className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium">
                                            {term.title}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            {term.date}
                                        </p>
                                    </div>
                                    <span className="shrink-0 rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700">
                                        {term.status}
                                    </span>
                                </div>
                            )) : (
                                <p className="py-8 text-center text-sm text-slate-400">
                                    Текширувда терминлар йўқ
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <h3 className="font-semibold text-slate-900">
                            Сўнгги фаолият
                        </h3>

                        <div className="mt-5 space-y-4">
                            {recentActivity.length ? recentActivity.map(item => (
                                <div key={item.id} className="flex gap-3">
                                    <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                                        <CircleCheck size={15} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium">
                                            {item.text}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            {item.detail}
                                        </p>
                                    </div>
                                    <span className="whitespace-nowrap text-xs text-slate-400">
                                        {item.time}
                                    </span>
                                </div>
                            )) : (
                                <p className="py-8 text-center text-sm text-slate-400">
                                    Фаолият мавжуд эмас
                                </p>
                            )}
                        </div>
                    </div>

                </section>

                <footer className="pb-3 pt-1 text-center text-xs text-slate-400">
                    RadioTerm
                </footer>

            </div>
        </AdminLayout>
    );
}
