
import React from 'react';
import {
    BookOpen,
    Languages,
    FileText,
    ShieldCheck,
} from 'lucide-react';

const stats = [
    {
        label: 'Терминов в базе',
        value: '2 480',
        icon: BookOpen,
    },
    {
        label: 'Языков',
        value: '3',
        icon: Languages,
    },
    {
        label: 'Источников',
        value: '156',
        icon: FileText,
    },
    {
        label: 'Проверенных терминов',
        value: '94%',
        icon: ShieldCheck,
    },
];

export default function StatsSection({ data = stats }) {
    return (
        <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {data.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <Icon size={22} />
                            </div>

                            <div className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                {item.value}
                            </div>

                            <div className="mt-1 text-sm text-slate-500">
                                {item.label}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
