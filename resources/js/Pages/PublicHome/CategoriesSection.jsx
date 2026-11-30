import React from 'react';
import { router } from '@inertiajs/react';
import {
    Radio,
    Wifi,
    Network,
    Globe2,
    ArrowRight,
} from 'lucide-react';

const icons = [Radio, Wifi, Network, Globe2];

const colors = [
    'bg-blue-50 text-blue-700',
    'bg-violet-50 text-violet-700',
    'bg-emerald-50 text-emerald-700',
    'bg-amber-50 text-amber-700',
];

export default function CategoriesSection({
    categories = [],
    selectedCategory,
    setCategory,
}) {
    const selectCategory = (category) => {
        setCategory(category);
        router.get(`/categories/${category}/technologies`,{});
   
            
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
                    Категории технологие
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Выберите тематический раздел для быстрого поиска
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((item, index) => {
                    const Icon = icons[index % icons.length];

                    const active = selectedCategory === item.id;

                    const title =
                        item.translations?.[0]?.name ?? item.name;

                    return (
                        <button
                            type="button"
                            key={item.id}
                            onClick={() => selectCategory(item.id)}
                            className={`group cursor-pointer rounded-2xl border bg-white p-5 text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg ${
                                active
                                    ? 'border-blue-500 ring-2 ring-blue-100'
                                    : 'border-slate-200'
                            }`}
                        >
                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                    colors[index % colors.length]
                                }`}
                            >
                                <Icon size={24} />
                            </div>

                            <h3 className="mt-5 font-semibold leading-6 text-slate-800 group-hover:text-blue-700">
                                {title}
                            </h3>

                            <div className="mt-3 flex items-center justify-between">
                                <span className="text-sm text-slate-500">
                                    {item.terms_count ?? 0} терминов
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