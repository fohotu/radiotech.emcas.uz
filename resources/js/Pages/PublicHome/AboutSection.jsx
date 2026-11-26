
import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function AboutSection() {
    return (
        <section
            id="about"
            className="mx-auto max-w-7xl px-5 py-14 lg:px-8"
        >
            <div className="flex flex-col justify-between gap-6 rounded-3xl bg-slate-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-300">
                        <ShieldCheck size={18} />
                        Достоверность и источники
                    </div>

                    <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                        Определения с указанием первоисточника
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-slate-300">
                        Система помогает находить терминологию,
                        сравнивать переводы и проверять определения
                        по нормативным материалам.
                    </p>
                </div>

                <a
                    href="#catalog"
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-blue-50"
                >
                    Открыть словарь
                    <ArrowRight size={17} />
                </a>
            </div>
        </section>
    );
}
