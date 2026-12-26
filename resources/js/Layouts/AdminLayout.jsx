
import React, { useState } from 'react';
import { Head, Link, usePage,router } from '@inertiajs/react';
import {
    LayoutDashboard, BookOpen, Cpu, Users, Settings,
    ChartNoAxesCombined, Search, Bell, ChevronDown,
    Plus, Globe2, Activity, Menu, X,
} from 'lucide-react';
import axios from 'axios';

import { useForm } from '@inertiajs/react';
import { LogOut } from 'lucide-react';



export default function AdminLayout({
    children,
    title = 'Главная панель',
    termCount = 0,
}) {

   
    const { url, props } = usePage();
    const t = props.translations;

    const { post, processing } = useForm();

    const logout = () => {
        post(route('logout'));
    };


    const menu1 = [
    { label: t.dashboard, href: '/admin', icon: LayoutDashboard },
    { label: t.terms, href: '/admin/terms', icon: BookOpen },
    { label: t.technologies, href: '/admin/technologies', icon: Cpu },
    { label: t.users, href: '/admin/users', icon: Users },
    { label: t.statistics, href: '/admin/statistics', icon: ChartNoAxesCombined },
    { label:t.settings, href: '/admin/settings', icon: Settings },
];




    
    const [mobileOpen, setMobileOpen] = useState(false);
    const user = props.auth?.user;

    const role =
    user?.role ??
    user?.roles?.[0]?.name ??
    'user';

    const isAdmin = role === 'admin';
    const isEditor = role === 'editor';
    const isUser = role === 'user';

    const canManageTerms = isAdmin || isEditor;
    const canCreateTerms = isAdmin || isEditor;
    const canDeleteTerms = isAdmin;
    const canManageTechnologies = isAdmin || isEditor;
    const canViewStatistics = isAdmin || isEditor;


    const userName = user?.name ?? 'Администратор';
    const isActive = (href) => {
        if (href === '/admin') {
            return url === '/admin' || url === '/admin/';
        }
        return url === href || url.startsWith(`${href}/`);
    };
    

    const languages = [
        { code: 'ru', label: 'Русский' },
        { code: 'uz', label: "O'zbekcha" },
        { code: 'en', label: 'English' },
    ];


    const menu = [
        {
            label: t.dashboard,
            href: '/admin',
            icon: LayoutDashboard,
            roles: ['admin', 'editor', 'user'],
        },
        {
            label: t.terms,
            href: '/admin/terms',
            icon: BookOpen,
            roles: ['admin', 'editor', 'user'],
        },
        {
            label: t.technologies,
            href: '/admin/technologies',
            icon: Cpu,
            roles: ['admin', 'editor', 'user'],
        },
        {
            label: t.users,
            href: '/admin/users',
            icon: Users,
            roles: ['admin'],
        },
        {
            label: t.statistics,
            href: '/admin/statistics',
            icon: ChartNoAxesCombined,
            roles: ['admin', 'editor'],
        },
        {
            label: t.settings,
            href: '/admin/settings',
            icon: Settings,
            roles: ['admin'],
        },
    ];

    const visibleMenu = menu.filter(item =>
        item.roles.includes(role)
    );


    const changeLanguage = async (language) => {
        try {
            const response = await axios.post('/admin/users/language', {
                language:language.toLowerCase(),
            });

            if (response.data.success) {
                setLocale(language)
                // после изменения перезагрузить Inertia props
                router.reload({
                    only: ['auth', 'main_menu','translations'],
                });
            }
        } catch (error) {
            console.error(t.language_change_error+':', error);
        }
    };

    const [locale, setLocale] = useState('ru');

    return (
        <>
            <Head title={title} />
            <div className="min-h-screen bg-slate-50 text-slate-800">
                {mobileOpen && (
                    <button
                        aria-label={t.close_menu}
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
                    />
                )}
                {/* SIDEBAR */}
                <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>
                    <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
                        <Link href="/admin" className="flex items-center gap-3">
                            <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
                                <Activity size={21} />
                            </div>
                            <div>
                                <div className="font-bold tracking-tight text-slate-900">
                                    TERMINOLOGY
                                </div>
                                <div className="text-[10px] font-semibold tracking-[.18em] text-slate-400">
                                    MANAGEMENT SYSTEM
                                </div>
                            </div>
                        </Link>
                        <button
                            onClick={() => setMobileOpen(false)}
                            className="text-slate-400 lg:hidden"
                        >
                            <X size={20} />
                        </button>
                    </div>
                    <div className="px-4 pt-7">
                        <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">
                            {t.workspace}
                        </p>
                        <nav className="space-y-1">
                            {
                                //menu.map(({ label, href, icon: Icon }) => (
                                visibleMenu.map(({ label, href, icon: Icon }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                                        isActive(href)
                                            ? 'bg-indigo-50 text-indigo-700'
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                >
                                    <Icon size={19} />
                                    {label}

                                    {label === 'Термины и определения' && (
                                        <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">
                                            {termCount}
                                        </span>
                                    )}
                                </Link>
                            ))}

                        </nav>
                        
                    </div>
                    {/* SIDEBAR FOOTER */}
                    <div className="mt-auto p-4">
                        <div className="rounded-2xl bg-slate-900 p-4 text-white">
                            <div className="mb-2 flex items-center gap-2 text-indigo-300">
                                <Globe2 size={17} />
                                <span className="text-xs font-semibold">
                                    {t.multilingual_dictionary}
                                </span>
                            </div>
                            <p className="text-xs leading-5 text-slate-300">
                                {t.manage_terms_and_translations}
                            </p>
                           

                            {canCreateTerms && (
                                <Link
                                    href="/admin/terms/create"
                                    className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/15"
                                >
                                    <Plus size={14} />
                                    {t.add_term}
                                </Link>
                            )}
                        </div>
                        <div className="mt-4 flex items-center gap-3 px-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                                {userName.substring(0, 2).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold">
                                    {userName}
                                </p>
                                <p className="text-xs text-slate-400">
                                    {user?.email ?? 'Системный доступ'}
                                </p>
                                <span className={`mt-1 inline-flex rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                                    isAdmin
                                        ? 'bg-indigo-100 text-indigo-700'
                                        : isEditor
                                            ? 'bg-amber-100 text-amber-700'
                                            : 'bg-slate-100 text-slate-600'
                                }`}>
                                    {isAdmin ? 'ADMIN' : isEditor ? 'EDITOR' : 'USER'}
                                </span>
                            </div>
                            <Settings size={17} className="text-slate-400" />
                        </div>
                    </div>
                </aside>
                {/* MAIN CONTENT */}
                <main className="min-h-screen lg:pl-64">
                    {/* HEADER */}
                    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setMobileOpen(true)}
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                            >
                                <Menu size={21} />
                            </button>
                            <div>
                                <p className="text-xs text-slate-400">
                                    {t.workspace} / {title}
                                </p>
                                <h1 className="text-lg font-semibold text-slate-900">
                                    {title}
                                </h1>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-4">
                            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
                                <Search size={16} className="text-slate-400" />
                                <input
                                    placeholder={t.search}
                                    className="w-36 bg-transparent text-sm outline-none"
                                />
                            </div>

                            <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500">
                                <Bell size={18} />
                                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
                            </button>
                             
                            <div className="relative">
                                <select
                                    value={locale}
                                    onChange={(e) =>{
                                            setLocale(e.target.value)
                                            changeLanguage(e.target.value)
                                        } 
                                    }
                                    className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-sm font-medium text-slate-600"
                                >
                                    {languages.map((language) => (
                                        <option key={language.code} value={language.code}>
                                            {language.label}
                                        </option>
                                    ))}
                                </select>

                                
                                <ChevronDown
                                    size={14}
                                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                                />

                              
                            </div>


                             <button
                                    onClick={logout}
                                    disabled={processing}
                                    className="flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                >
                                    <LogOut size={17} />
                                 
                                </button>

                        </div>
                    </header>

                    {/* PAGE CONTENT */}
                    <div className="mx-auto max-w-[1500px] p-4 sm:p-8">
                        {children}
                    </div>

                </main>
            </div>
        </>
    );
}
