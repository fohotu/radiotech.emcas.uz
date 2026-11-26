<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class TechnologyDemoSeeder extends Seeder
{
    private array $locales = ['ru', 'uz', 'en'];

    private array $categories = [
        [
            'ru' => 'Радиосвязь',
            'uz' => 'Radioaloqa',
            'en' => 'Radio Communication',
        ],
        [
            'ru' => 'Мобильная связь',
            'uz' => 'Mobil aloqa',
            'en' => 'Mobile Communication',
        ],
        [
            'ru' => 'Спутниковая связь',
            'uz' => 'Sun’iy yo‘ldosh aloqasi',
            'en' => 'Satellite Communication',
        ],
        [
            'ru' => 'Радиолокация',
            'uz' => 'Radiolokatsiya',
            'en' => 'Radar Technology',
        ],
        [
            'ru' => 'Радионавигация',
            'uz' => 'Radionavigatsiya',
            'en' => 'Radio Navigation',
        ],
        [
            'ru' => 'Антенные системы',
            'uz' => 'Antenna tizimlari',
            'en' => 'Antenna Systems',
        ],
        [
            'ru' => 'Цифровое телевидение',
            'uz' => 'Raqamli televideniye',
            'en' => 'Digital Television',
        ],
        [
            'ru' => 'Беспроводные сети',
            'uz' => 'Simsiz tarmoqlar',
            'en' => 'Wireless Networks',
        ],
        [
            'ru' => 'Радиочастотный мониторинг',
            'uz' => 'Radiochastota monitoringi',
            'en' => 'Radio Frequency Monitoring',
        ],
        [
            'ru' => 'Электромагнитная совместимость',
            'uz' => 'Elektromagnit moslashuvchanlik',
            'en' => 'Electromagnetic Compatibility',
        ],
        [
            'ru' => 'Оптическая связь',
            'uz' => 'Optik aloqa',
            'en' => 'Optical Communication',
        ],
        [
            'ru' => 'Интернет вещей',
            'uz' => 'Buyumlar interneti',
            'en' => 'Internet of Things',
        ],
    ];

    private array $technologies = [
        [
            'ru' => 'Технология LTE',
            'uz' => 'LTE texnologiyasi',
            'en' => 'LTE Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология 5G NR',
            'uz' => '5G NR texnologiyasi',
            'en' => '5G NR Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология GSM',
            'uz' => 'GSM texnologiyasi',
            'en' => 'GSM Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология CDMA',
            'uz' => 'CDMA texnologiyasi',
            'en' => 'CDMA Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология OFDM',
            'uz' => 'OFDM texnologiyasi',
            'en' => 'OFDM Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология Wi-Fi',
            'uz' => 'Wi-Fi texnologiyasi',
            'en' => 'Wi-Fi Technology',
            'category' => 7,
        ],
        [
            'ru' => 'Технология WiMAX',
            'uz' => 'WiMAX texnologiyasi',
            'en' => 'WiMAX Technology',
            'category' => 7,
        ],
        [
            'ru' => 'Технология Bluetooth',
            'uz' => 'Bluetooth texnologiyasi',
            'en' => 'Bluetooth Technology',
            'category' => 7,
        ],
        [
            'ru' => 'Технология Zigbee',
            'uz' => 'Zigbee texnologiyasi',
            'en' => 'Zigbee Technology',
            'category' => 7,
        ],
        [
            'ru' => 'Технология LoRaWAN',
            'uz' => 'LoRaWAN texnologiyasi',
            'en' => 'LoRaWAN Technology',
            'category' => 11,
        ],
        [
            'ru' => 'Технология NB-IoT',
            'uz' => 'NB-IoT texnologiyasi',
            'en' => 'NB-IoT Technology',
            'category' => 11,
        ],
        [
            'ru' => 'Технология RFID',
            'uz' => 'RFID texnologiyasi',
            'en' => 'RFID Technology',
            'category' => 11,
        ],
        [
            'ru' => 'Технология NFC',
            'uz' => 'NFC texnologiyasi',
            'en' => 'NFC Technology',
            'category' => 11,
        ],
        [
            'ru' => 'Технология GNSS',
            'uz' => 'GNSS texnologiyasi',
            'en' => 'GNSS Technology',
            'category' => 4,
        ],
        [
            'ru' => 'Технология GPS',
            'uz' => 'GPS texnologiyasi',
            'en' => 'GPS Technology',
            'category' => 4,
        ],
        [
            'ru' => 'Технология ГЛОНАСС',
            'uz' => 'GLONASS texnologiyasi',
            'en' => 'GLONASS Technology',
            'category' => 4,
        ],
        [
            'ru' => 'Технология Galileo',
            'uz' => 'Galileo texnologiyasi',
            'en' => 'Galileo Technology',
            'category' => 4,
        ],
        [
            'ru' => 'Технология BeiDou',
            'uz' => 'BeiDou texnologiyasi',
            'en' => 'BeiDou Technology',
            'category' => 4,
        ],
        [
            'ru' => 'Технология VSAT',
            'uz' => 'VSAT texnologiyasi',
            'en' => 'VSAT Technology',
            'category' => 2,
        ],
        [
            'ru' => 'Технология DVB-S2',
            'uz' => 'DVB-S2 texnologiyasi',
            'en' => 'DVB-S2 Technology',
            'category' => 6,
        ],
        [
            'ru' => 'Технология DVB-T2',
            'uz' => 'DVB-T2 texnologiyasi',
            'en' => 'DVB-T2 Technology',
            'category' => 6,
        ],
        [
            'ru' => 'Технология IPTV',
            'uz' => 'IPTV texnologiyasi',
            'en' => 'IPTV Technology',
            'category' => 6,
        ],
        [
            'ru' => 'Технология MIMO',
            'uz' => 'MIMO texnologiyasi',
            'en' => 'MIMO Technology',
            'category' => 5,
        ],
        [
            'ru' => 'Технология Massive MIMO',
            'uz' => 'Massive MIMO texnologiyasi',
            'en' => 'Massive MIMO Technology',
            'category' => 5,
        ],
        [
            'ru' => 'Технология Beamforming',
            'uz' => 'Beamforming texnologiyasi',
            'en' => 'Beamforming Technology',
            'category' => 5,
        ],
        [
            'ru' => 'Технология OFDMA',
            'uz' => 'OFDMA texnologiyasi',
            'en' => 'OFDMA Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология SC-FDMA',
            'uz' => 'SC-FDMA texnologiyasi',
            'en' => 'SC-FDMA Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология FDD',
            'uz' => 'FDD texnologiyasi',
            'en' => 'FDD Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология TDD',
            'uz' => 'TDD texnologiyasi',
            'en' => 'TDD Technology',
            'category' => 1,
        ],
        [
            'ru' => 'Технология SDR',
            'uz' => 'SDR texnologiyasi',
            'en' => 'Software Defined Radio',
            'category' => 8,
        ],
    ];

    public function run(): void
    {
        DB::transaction(function () {
            $now = now();

            // 1. Technology categories

            $categoryIds = [];

            foreach ($this->categories as $index => $category) {
                $slug = Str::slug($category['en']);

                DB::table('technology_categories')->updateOrInsert(
                    ['slug' => $slug],
                    [
                        'parent_id' => null,
                        'name' => $category['en'],
                        'description' => $this->description(
                            $category['en'],
                            'en'
                        ),
                        'sort_order' => $index + 1,
                        'is_published' => true,
                        'deleted_at' => null,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]
                );

                $categoryId = DB::table('technology_categories')
                    ->where('slug', $slug)
                    ->value('id');

                $categoryIds[] = $categoryId;

                foreach ($this->locales as $locale) {
                    DB::table('technology_category_translations')
                        ->updateOrInsert(
                            [
                                'technology_category_id' => $categoryId,
                                'locale' => $locale,
                            ],
                            [
                                'name' => $category[$locale],
                                'description' => $this->description(
                                    $category[$locale],
                                    $locale
                                ),
                                'created_at' => $now,
                                'updated_at' => $now,
                            ]
                        );
                }
            }

            // 2. Technologies

            $total = 100;

            for ($i = 1; $i <= $total; $i++) {
                $item = $this->technologies[
                    ($i - 1) % count($this->technologies)
                ];

                $number = str_pad($i, 3, '0', STR_PAD_LEFT);

                $names = [
                    'ru' => $item['ru'] . ' ' . $number,
                    'uz' => $item['uz'] . ' ' . $number,
                    'en' => $item['en'] . ' ' . $number,
                ];

                $slug = Str::slug($item['en']) . '-' . $number;

                $categoryId = $categoryIds[
                    $item['category'] - 1
                ];

                $status = $i % 5 === 0 ? 'draft' : 'published';

                DB::table('technologies')->updateOrInsert(
                    ['slug' => $slug],
                    [
                        'category_id' => $categoryId,
                        'name' => $names['en'],
                        'abbreviation' => strtoupper(
                            Str::before($item['en'], ' ')
                        ),
                        'description' => $this->description(
                            $names['en'],
                            'en'
                        ),
                        'status' => $status,
                        'metadata' => json_encode([
                            'demo' => true,
                            'technology_number' => $i,
                            'category' => $item['category'],
                        ], JSON_UNESCAPED_UNICODE),
                        'deleted_at' => null,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]
                );

                $technologyId = DB::table('technologies')
                    ->where('slug', $slug)
                    ->value('id');

                // Translations

                foreach ($this->locales as $locale) {
                    DB::table('technology_translations')->updateOrInsert(
                        [
                            'technology_id' => $technologyId,
                            'locale' => $locale,
                        ],
                        [
                            'name' => $names[$locale],
                            'description' => $this->description(
                                $names[$locale],
                                $locale
                            ),
                            'created_at' => $now,
                            'updated_at' => $now,
                        ]
                    );
                }
            }
        });

        $this->command->info('Technology demo data created successfully.');
        $this->command->info('12 categories, 100 technologies and 300 translations.');
    }

    private function description(string $name, string $locale): string
    {
        return match ($locale) {
            'ru' => "{$name} — технология, применяемая в современных системах радиосвязи, телекоммуникаций и передачи данных. Обеспечивает реализацию определённых функций сети и повышает эффективность использования технических ресурсов.",
            'uz' => "{$name} zamonaviy radioaloqa, telekommunikatsiya va ma’lumot uzatish tizimlarida qo‘llaniladigan texnologiyadir. U tarmoq funksiyalarini amalga oshirish va texnik resurslardan samarali foydalanishni ta’minlaydi.",
            default => "{$name} is a technology used in modern radio communication, telecommunications and data transmission systems. It enables specific network functions and improves the efficiency of technical resource utilization.",
        };
    }
}
