
import React from 'react';
import {
    Radio,
    Wifi,
    Network,
    Globe2,
    ArrowRight,
} from 'lucide-react';

const categories = [
    {
        id: 1,
        title: 'Радиочастотный спектр',
        count: 420,
        icon: Radio,
        color: 'blue',
    },
    {
        id: 2,
        title: 'Радиосвязь',
        count: 365,
        icon: Wifi,
        color: 'violet',
    },
    {
        id: 3,
        title: 'Телекоммуникации',
        count: 512,
        icon: Network,
        color: 'emerald',
    },
    {
        id: 4,
        title: 'Стандарты ITU',
        count: 284,
        icon: Globe2,
        color: 'amber',
    },
];

const colors = {
    blue: 'bg-blue-50 text-blue-700',
    violet: 'bg-violet-50 text-violet-700',
    emerald: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
};

export default function CategoriesSection({
    selectedCategory,
    setCategory,
}) {
    const selectCategory = (category) => {
        setCategory(category);

        document
            .getElementById('catalog')
            ?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="categories"
            className="mx-auto max-w-7xl px-5 py-12 lg:px-8"
        >
            <div className="mb-6">
                <p className="text-sm font-semibold text-blue-700">
                    Области знаний
                </p>

                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Категории терминов
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Выберите тематический раздел для быстрого поиска
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((item) => {
                    const Icon = item.icon;

                    const active = selectedCategory === item.title;

                    return (
                        <button
                            type="button"
                            key={item.id}
                            onClick={() => selectCategory(item.title)}
                            className={`group rounded-2xl border bg-white p-5 text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg ${
                                active
                                    ? 'border-blue-500 ring-2 ring-blue-100'
                                    : 'border-slate-200'
                            }`}
                        >
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[item.color]}`}>
                                <Icon size={24} />
                            </div>

                            <h3 className="mt-5 font-semibold leading-6 text-slate-800 group-hover:text-blue-700">
                                {item.title}
                            </h3>

                            <div className="mt-3 flex items-center justify-between">
                                <span className="text-sm text-slate-500">
                                    {item.count} терминов
                                </span>

                                <ArrowRight
                                    size={17}
                                    className="text-slate-400 group-hover:text-blue-700"
                                />
                            </div>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}
