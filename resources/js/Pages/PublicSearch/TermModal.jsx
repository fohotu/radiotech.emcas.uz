
import React from 'react';
import { X, FileText, Clock3, BookOpen } from 'lucide-react';

export default function TermModal({
    term,
    onClose,
    language = 'ru',
}) {
    if (!term) return null;

    const translation = term.translations?.[0];
    const definition = term.definitions?.[0];
    const sourceEdition = definition?.source_edition;
    const source = sourceEdition?.source;

    const locale = {
        ru: 'ru-RU',
        uz: 'uz-UZ',
        en: 'en-GB',
    }[language] ?? 'ru-RU';

    const formatDate = (date) => {
        if (!date) return '-';

        return new Date(date).toLocaleDateString(locale, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="term-dialog-title"
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                            {language.toUpperCase()}
                        </span>

                        <h2
                            id="term-dialog-title"
                            className="mt-2 text-2xl font-bold text-slate-900"
                        >
                            {translation?.title || 'Без названия'}
                        </h2>

                        {translation?.description && (
                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                {translation.description}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Закрыть"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* Definition */}
                <div className="mt-7">
                    <h3 className="text-sm font-semibold text-slate-500">
                        {language === 'uz'
                            ? 'TA’RIF'
                            : language === 'en'
                                ? 'DEFINITION'
                                : 'ОПРЕДЕЛЕНИЕ'}
                    </h3>

                    <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-700">
                        {definition?.definition || 'Определение отсутствует'}
                    </p>
                </div>

                {/* Additional information */}
                {(translation?.pronunciation || translation?.usage_note) && (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {translation?.pronunciation && (
                            <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs font-semibold text-slate-500">
                                    Произношение
                                </p>
                                <p className="mt-2 text-sm text-slate-700">
                                    {translation.pronunciation}
                                </p>
                            </div>
                        )}

                        {translation?.usage_note && (
                            <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs font-semibold text-slate-500">
                                    Примечание по использованию
                                </p>
                                <p className="mt-2 text-sm leading-6 text-slate-700">
                                    {translation.usage_note}
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Source */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                    <h3 className="text-sm font-semibold text-slate-700">
                        Источник определения
                    </h3>

                    <div className="mt-3 flex items-start gap-2 text-sm text-slate-600">
                        <FileText size={16} className="mt-0.5 shrink-0" />
                        <div>
                            <p className="font-medium">
                                {source?.title || 'Источник не указан'}
                            </p>

                            {source?.identifier && (
                                <p className="mt-1 text-slate-500">
                                    {source.identifier}
                                </p>
                            )}
                        </div>
                    </div>

                    {sourceEdition && (
                        <div className="mt-3 flex items-start gap-2 text-sm text-slate-500">
                            <BookOpen size={16} className="mt-0.5 shrink-0" />

                            <div>
                                {sourceEdition.edition_label && (
                                    <p>
                                        Издание: {sourceEdition.edition_label}
                                    </p>
                                )}

                                {sourceEdition.version && (
                                    <p>
                                        Версия: {sourceEdition.version}
                                    </p>
                                )}

                                {definition?.page_reference && (
                                    <p>
                                        Страница: {definition.page_reference}
                                    </p>
                                )}

                                {definition?.clause_reference && (
                                    <p>
                                        Пункт: {definition.clause_reference}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                        <Clock3 size={14} />
                        Дата обновления: {formatDate(term.updated_at)}
                    </p>
                </div>

                {/* Footer */}
                <div className="mt-7 flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                    >
                        Закрыть
                    </button>
                </div>
            </section>
        </div>
    );
}
