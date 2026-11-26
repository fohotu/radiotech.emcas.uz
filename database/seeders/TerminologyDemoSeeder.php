<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class TerminologyDemoSeeder extends Seeder
{
    private array $locales = ['ru', 'uz', 'en'];

    private array $concepts = [
        [
            'ru' => 'Радиочастота',
            'uz' => 'Radiochastota',
            'en' => 'Radio frequency',
        ],
        [
            'ru' => 'Радиочастотный спектр',
            'uz' => 'Radiochastota spektri',
            'en' => 'Radio frequency spectrum',
        ],
        [
            'ru' => 'Электромагнитная волна',
            'uz' => 'Elektromagnit to‘lqin',
            'en' => 'Electromagnetic wave',
        ],
        [
            'ru' => 'Радиосигнал',
            'uz' => 'Radio signal',
            'en' => 'Radio signal',
        ],
        [
            'ru' => 'Несущая частота',
            'uz' => 'Tashuvchi chastota',
            'en' => 'Carrier frequency',
        ],
        [
            'ru' => 'Полоса пропускания',
            'uz' => 'O‘tkazish polosasi',
            'en' => 'Bandwidth',
        ],
        [
            'ru' => 'Модуляция',
            'uz' => 'Modulyatsiya',
            'en' => 'Modulation',
        ],
        [
            'ru' => 'Демодуляция',
            'uz' => 'Demodulyatsiya',
            'en' => 'Demodulation',
        ],
        [
            'ru' => 'Радиопередатчик',
            'uz' => 'Radio uzatgich',
            'en' => 'Radio transmitter',
        ],
        [
            'ru' => 'Радиоприёмник',
            'uz' => 'Radio qabul qilgich',
            'en' => 'Radio receiver',
        ],
        [
            'ru' => 'Антенна',
            'uz' => 'Antenna',
            'en' => 'Antenna',
        ],
        [
            'ru' => 'Коэффициент усиления',
            'uz' => 'Kuchaytirish koeffitsiyenti',
            'en' => 'Gain factor',
        ],
        [
            'ru' => 'Радиопомеха',
            'uz' => 'Radio xalaqit',
            'en' => 'Radio interference',
        ],
        [
            'ru' => 'Радиолокация',
            'uz' => 'Radiolokatsiya',
            'en' => 'Radar technology',
        ],
        [
            'ru' => 'Радионавигация',
            'uz' => 'Radionavigatsiya',
            'en' => 'Radio navigation',
        ],
        [
            'ru' => 'Спутниковая связь',
            'uz' => 'Sun’iy yo‘ldosh aloqasi',
            'en' => 'Satellite communication',
        ],
        [
            'ru' => 'Мобильная связь',
            'uz' => 'Mobil aloqa',
            'en' => 'Mobile communication',
        ],
        [
            'ru' => 'Радиорелейная связь',
            'uz' => 'Radioreley aloqa',
            'en' => 'Microwave communication',
        ],
        [
            'ru' => 'Цифровая модуляция',
            'uz' => 'Raqamli modulyatsiya',
            'en' => 'Digital modulation',
        ],
        [
            'ru' => 'Аналоговая модуляция',
            'uz' => 'Analog modulyatsiya',
            'en' => 'Analog modulation',
        ],
        [
            'ru' => 'Радиочастотный канал',
            'uz' => 'Radiochastota kanali',
            'en' => 'Radio frequency channel',
        ],
        [
            'ru' => 'Защитный интервал',
            'uz' => 'Himoya intervali',
            'en' => 'Guard interval',
        ],
        [
            'ru' => 'Спектральная плотность',
            'uz' => 'Spektral zichlik',
            'en' => 'Spectral density',
        ],
        [
            'ru' => 'Эффективная мощность',
            'uz' => 'Samarali quvvat',
            'en' => 'Effective power',
        ],
        [
            'ru' => 'Поляризация сигнала',
            'uz' => 'Signal qutblanishi',
            'en' => 'Signal polarization',
        ],
        [
            'ru' => 'Радиочастотное излучение',
            'uz' => 'Radiochastota nurlanishi',
            'en' => 'Radio frequency emission',
        ],
        [
            'ru' => 'Электромагнитная совместимость',
            'uz' => 'Elektromagnit moslashuvchanlik',
            'en' => 'Electromagnetic compatibility',
        ],
        [
            'ru' => 'Радиочастотная идентификация',
            'uz' => 'Radiochastotali identifikatsiya',
            'en' => 'Radio frequency identification',
        ],
        [
            'ru' => 'Радиомониторинг',
            'uz' => 'Radiomonitoring',
            'en' => 'Radio monitoring',
        ],
        [
            'ru' => 'Радиочастотное распределение',
            'uz' => 'Radiochastotalarni taqsimlash',
            'en' => 'Frequency allocation',
        ],
        [
            'ru' => 'Радиочастотное присвоение',
            'uz' => 'Radiochastota biriktirish',
            'en' => 'Frequency assignment',
        ],
        [
            'ru' => 'Радиочастотное регулирование',
            'uz' => 'Radiochastotani tartibga solish',
            'en' => 'Frequency regulation',
        ],
        [
            'ru' => 'Радиочастотная служба',
            'uz' => 'Radiochastota xizmati',
            'en' => 'Radio frequency service',
        ],
        [
            'ru' => 'Радиочастотная сеть',
            'uz' => 'Radiochastota tarmog‘i',
            'en' => 'Radio frequency network',
        ],
        [
            'ru' => 'Радиочастотное оборудование',
            'uz' => 'Radiochastota uskunasi',
            'en' => 'Radio frequency equipment',
        ],
    ];

    private array $categories = [
        [
            'ru' => 'Радиочастотный спектр',
            'uz' => 'Radiochastota spektri',
            'en' => 'Radio Frequency Spectrum',
        ],
        [
            'ru' => 'Радиосвязь',
            'uz' => 'Radioaloqa',
            'en' => 'Radio Communication',
        ],
        [
            'ru' => 'Радиотехнологии',
            'uz' => 'Radio texnologiyalari',
            'en' => 'Radio Technologies',
        ],
        [
            'ru' => 'Радиооборудование',
            'uz' => 'Radio uskunalari',
            'en' => 'Radio Equipment',
        ],
        [
            'ru' => 'Электромагнитные волны',
            'uz' => 'Elektromagnit to‘lqinlar',
            'en' => 'Electromagnetic Waves',
        ],
        [
            'ru' => 'Антенные системы',
            'uz' => 'Antenna tizimlari',
            'en' => 'Antenna Systems',
        ],
        [
            'ru' => 'Модуляция и сигналы',
            'uz' => 'Modulyatsiya va signallar',
            'en' => 'Modulation and Signals',
        ],
        [
            'ru' => 'Спутниковая связь',
            'uz' => 'Sun’iy yo‘ldosh aloqasi',
            'en' => 'Satellite Communication',
        ],
        [
            'ru' => 'Мобильные сети',
            'uz' => 'Mobil tarmoqlar',
            'en' => 'Mobile Networks',
        ],
        [
            'ru' => 'Радиомониторинг',
            'uz' => 'Radiomonitoring',
            'en' => 'Radio Monitoring',
        ],
        [
            'ru' => 'Радиолокация',
            'uz' => 'Radiolokatsiya',
            'en' => 'Radar Systems',
        ],
        [
            'ru' => 'Радионавигация',
            'uz' => 'Radionavigatsiya',
            'en' => 'Radio Navigation',
        ],
        [
            'ru' => 'Электромагнитная совместимость',
            'uz' => 'Elektromagnit moslashuvchanlik',
            'en' => 'Electromagnetic Compatibility',
        ],
        [
            'ru' => 'Регулирование радиочастот',
            'uz' => 'Radiochastotalarni tartibga solish',
            'en' => 'Frequency Regulation',
        ],
        [
            'ru' => 'Технические параметры',
            'uz' => 'Texnik parametrlar',
            'en' => 'Technical Parameters',
        ],
    ];

    public function run(): void
    {
        DB::transaction(function () {
            $now = now();

            // -----------------------------------------
            // 1. Categories
            // -----------------------------------------

            $categoryIds = [];

            foreach ($this->categories as $index => $category) {
                $categoryId = DB::table('categories')->insertGetId([
                    'slug' => Str::slug($category['en']),
                    'parent_id' => null,
                    'sort_order' => $index + 1,
                    'status' => 'active',
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);

                $categoryIds[] = $categoryId;

                foreach ($this->locales as $locale) {
                    DB::table('category_translations')->insert([
                        'category_id' => $categoryId,
                        'language_code' => $locale,
                        'title' => $category[$locale],
                        'description' => $this->categoryDescription(
                            $category[$locale],
                            $locale
                        ),
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            }

            // -----------------------------------------
            // 2. Sources
            // -----------------------------------------

            $sourceIds = [];

            $sources = [
                'ITU Radio Regulations',
                'ITU-R Recommendations',
                'ETSI Technical Standards',
                'IEEE Communications Standards',
                'Radio Engineering Handbook',
            ];

            foreach ($sources as $sourceTitle) {
                $sourceId = DB::table('sources')->insertGetId([
                    'title' => $sourceTitle,
                    'source_type' => 'standard',
                    'identifier' => 'DEMO-' . strtoupper(Str::random(8)),
                    'publisher' => 'Demo Publisher',
                    'description' => 'Fake source for demonstration purposes.',
                    'url' => null,
                    'metadata' => json_encode([
                        'demo' => true,
                    ]),
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);

                $sourceIds[] = $sourceId;
            }

            // -----------------------------------------
            // 3. Source editions
            // -----------------------------------------

            $editionIds = [];

            foreach ($sourceIds as $index => $sourceId) {
                $editionIds[] = DB::table('source_editions')->insertGetId([
                    'source_id' => $sourceId,
                    'edition_label' => 'Demo Edition ' . ($index + 1),
                    'version' => '1.' . ($index + 1),
                    'published_on' => now()->subYears($index)->toDateString(),
                    'effective_from' => now()->subYears($index)->toDateString(),
                    'effective_until' => null,
                    'status' => 'current',
                    'document_url' => null,
                    'file_path' => null,
                    'notes' => 'Demo edition. Not an official publication.',
                    'metadata' => json_encode(['demo' => true]),
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }

            // -----------------------------------------
            // 4. Terms, translations, definitions
            // -----------------------------------------

            $termIds = [];

            $termCount = 350;

            for ($i = 1; $i <= $termCount; $i++) {
                $concept = $this->concepts[($i - 1) % count($this->concepts)];

                $number = str_pad($i, 3, '0', STR_PAD_LEFT);

                $titles = [
                    'ru' => $concept['ru'] . ' ' . $number,
                    'uz' => $concept['uz'] . ' ' . $number,
                    'en' => $concept['en'] . ' ' . $number,
                ];

                $slug = Str::slug($concept['en']) . '-' . $number;

                $categoryId = $categoryIds[($i - 1) % count($categoryIds)];

                $status = $i % 5 === 0 ? 'draft' : 'published';

                $termId = DB::table('terms')->insertGetId([
                    'uuid' => (string) Str::uuid(),
                    'status' => $status,
                    'created_by' => null,
                    'updated_by' => null,
                    'view_count' => rand(0, 5000),
                    'published_at' => $status === 'published' ? $now : null,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);

                $termIds[] = $termId;

                // Translations

                foreach ($this->locales as $locale) {
                    DB::table('term_translations')->insert([
                        'term_id' => $termId,
                        'language_code' => $locale,
                        'title' => $titles[$locale],
                        'description' => $this->description($titles[$locale], $locale),
                        'pronunciation' => null,
                        'usage_note' => $this->usageNote($locale),
                        'slug' => $slug . '-' . $locale,
                        'created_by' => null,
                        'updated_by' => null,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);

                    // Definitions

                    DB::table('term_definitions')->insert([
                        'term_id' => $termId,
                        'language_code' => $locale,
                        'definition' => $this->definition(
                            $titles[$locale],
                            $locale
                        ),
                        'source_edition_id' => $editionIds[
                            ($i - 1) % count($editionIds)
                        ],
                        'page_reference' => 'Page ' . rand(1, 300),
                        'clause_reference' => 'Section ' . rand(1, 20),
                        'is_preferred' => true,
                        'editorial_note' => 'Automatically generated demo definition.',
                        'created_by' => null,
                        'updated_by' => null,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }

                // Category relation

                DB::table('category_term')->insert([
                    'category_id' => $categoryId,
                    'term_id' => $termId,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);

                // Alias

                DB::table('term_aliases')->insert([
                    'term_id' => $termId,
                    'language_code' => 'en',
                    'alias' => 'RF-' . $number,
                    'alias_type' => 'abbreviation',
                    'is_preferred' => false,
                    'source_edition_id' => $editionIds[
                        ($i - 1) % count($editionIds)
                    ],
                    'notes' => 'Generated demo alias.',
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);

                // Revision history

                DB::table('term_revisions')->insert([
                    'term_id' => $termId,
                    'revision_number' => 1,
                    'action' => 'created',
                    'snapshot' => json_encode([
                        'status' => $status,
                        'translations' => $titles,
                    ], JSON_UNESCAPED_UNICODE),
                    'change_summary' => 'Initial demo term creation.',
                    'changed_by' => null,
                    'created_at' => $now,
                ]);
            }

            // -----------------------------------------
            // 5. Term relations
            // -----------------------------------------

            foreach ($termIds as $index => $termId) {
                if (!isset($termIds[$index + 1])) {
                    continue;
                }

                DB::table('term_relations')->insert([
                    'term_id' => $termId,
                    'related_term_id' => $termIds[$index + 1],
                    'relation_type' => 'related',
                    'source_edition_id' => $editionIds[
                        $index % count($editionIds)
                    ],
                    'note' => 'Automatically generated demo relation.',
                    'created_by' => null,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }
        });

        $this->command->info('Terminology demo data created successfully.');
        $this->command->info('350 terms, 1050 translations and 15 categories.');
    }

    private function description(string $title, string $locale): string
    {
        return match ($locale) {
            'ru' => "Термин «{$title}» используется в области радиотехнологий и телекоммуникаций. Описывает техническое понятие, связанное с передачей, обработкой или распределением радиосигналов.",
            'uz' => "«{$title}» atamasi radio texnologiyalari va telekommunikatsiya sohasida qo‘llaniladi. Radio signallarni uzatish, qayta ishlash yoki taqsimlash bilan bog‘liq texnik tushunchani ifodalaydi.",
            default => "The term '{$title}' is used in radio technologies and telecommunications. It describes a technical concept related to the transmission, processing or allocation of radio signals.",
        };
    }

    private function definition(string $title, string $locale): string
    {
        return match ($locale) {
            'ru' => "{$title} — техническое понятие в области радиосвязи, характеризующее определённый процесс, параметр, устройство или характеристику радиосистемы.",
            'uz' => "{$title} — radioaloqa sohasidagi texnik tushuncha bo‘lib, radio tizimining muayyan jarayoni, parametri, qurilmasi yoki xususiyatini ifodalaydi.",
            default => "{$title} is a technical concept in radio communication describing a specific process, parameter, device or characteristic of a radio system.",
        };
    }

    private function usageNote(string $locale): string
    {
        return match ($locale) {
            'ru' => 'Используется в технической документации и материалах по радиосвязи.',
            'uz' => 'Radioaloqa bo‘yicha texnik hujjatlar va materiallarda qo‘llaniladi.',
            default => 'Used in technical documentation and radio communication materials.',
        };
    }

    private function categoryDescription(string $title, string $locale): string
    {
        return match ($locale) {
            'ru' => "Категория «{$title}». Содержит термины и определения соответствующего технического направления.",
            'uz' => "{$title} kategoriyasi. Tegishli texnik yo‘nalishdagi atamalar va ta’riflarni o‘z ichiga oladi.",
            default => "{$title} category. Contains terms and definitions related to this technical field.",
        };
    }
}
