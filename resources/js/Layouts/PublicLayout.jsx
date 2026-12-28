
import React, { useState } from 'react';
import {usePage, router } from '@inertiajs/react';
import {
    BookOpen,
    Menu,
    X,
} from 'lucide-react';

export default function PublicLayout({ children }) {

    const [mobileMenu, setMobileMenu] = useState(false);

    const { locale,translations } = usePage().props;

   // const [locale, setLocale] = useState('uz');

    const languages = [
        { code: 'uz', label: 'UZ' },
        { code: 'ru', label: 'RU' },
        { code: 'en', label: 'EN' },
    ];

    const changeLocale = (language) => {
        router.post(route('locale-public.switch'), {
            locale: language,
        }, {
            preserveScroll: true,
        });
    };

   

    const navigation = [
        { title: translations?.navigation?.search, href: '/search' },
        { title: translations?.navigation?.technologies, href: '/technologies' },
        { title: translations?.navigation?.dictionaries, href: '/dictionaries' },
        { title:  translations?.navigation?.about, href: '/about' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            {/* Header */}
            <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                    {/* Logo */}
                    <a href="#" className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
                            <BookOpen size={23} />
                        </div>

                        <div>
                            <div className="font-bold leading-tight text-slate-900">
                                RadioTerm
                            </div>

                            <div className="mt-1 text-xs text-slate-500">
                                Терминологическая система
                            </div>
                        </div>
                    </a>

                    {/* Desktop navigation */}
                    <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
                        {navigation.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="transition hover:text-blue-700"
                            >
                                {item.title}
                            </a>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-3">

                        {/* Language Switcher */}
                        <div className="flex items-center rounded-lg border border-slate-200 bg-white p-1">
                            {languages.map((language) => (
                                <button
                                    key={language.code}
                                    type="button"
                                    onClick={() => changeLocale(language.code)}
                                    className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
                                        locale === language.code
                                            ? 'bg-blue-700 text-white'
                                            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                                    }`}
                                >
                                    {language.label}
                                </button>
                            ))}
                        </div>    


                        <button
                            type="button"
                            onClick={() => setMobileMenu(!mobileMenu)}
                            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
                            aria-label="Открыть меню"
                        >
                            {mobileMenu
                                ? <X size={21} />
                                : <Menu size={21} />
                            }
                        </button>

                        <a
                            href="#"
                            className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            Войти
                        </a>
                    </div>
                </div>

                {/* Mobile navigation */}
                {mobileMenu && (
                    <nav className="grid gap-1 border-t border-slate-100 px-5 py-3 text-sm md:hidden">
                        {navigation.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileMenu(false)}
                                className="rounded-lg p-3 text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                            >
                                {item.title}
                            </a>
                        ))}
                    </nav>
                )}
            </header>

            {/* Page content */}
            <main>
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
                    <p>
                        © {new Date().getFullYear()} RadioTerm
                        {' '}— терминологическая система
                    </p>

                    <p>
                        Радиосвязь · Радиочастотный спектр · ITU
                    </p>
                </div>
            </footer>
        </div>
    );
}
