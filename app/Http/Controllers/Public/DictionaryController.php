<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Domain\Sources\Models\Source;
use App\Domain\Terms\Models\Term;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;

class DictionaryController extends Controller
{
    /**
     * Список словарей
     */
    public function index(): Response
    {
        $dictionaries = Source::query()
            ->withCount([
                'editions as editions_count',
            ])
            ->with([
                'editions' => function ($query) {
                    $query->withCount('terms');
                },
            ])
            ->latest()
            ->paginate(12);

        $dictionaries->getCollection()->transform(function ($source) {
            $source->terms_count = $source->editions->sum('terms_count');

            unset($source->editions);

            return $source;
        });

        return Inertia::render('PublicDictionaries/Index', [
            'dictionaries' => $dictionaries,
        ]);
    }

    /**
     * Термины словаря
     */
    public function show1(Source $source): Response
    {

        $terms = Term::query()
            ->where('status', 'published')
            ->whereHas('definitions.sourceEdition', function ($query) use ($source) {
                $query->where('source_id', $source->id);
            })
            ->with([
                'translations',
                'definitions' => function ($query) use ($source) {
                    $query->whereHas('sourceEdition', function ($editionQuery) use ($source) {
                        $editionQuery->where('source_id', $source->id);
                    })->with('sourceEdition');
                },
            ])
            ->distinct()
            ->latest()
            ->paginate(20);

        return Inertia::render('PublicDictionaries/Show', [
            'dictionary' => $source,
            'terms' => $terms,
        ]);
    }


    public function show(Request $request, Source $source): Response
    {
        $terms = Term::query()
            ->where('status', 'published')
            ->whereHas('definitions.sourceEdition', function ($query) use ($source) {
                $query->where('source_id', $source->id);
            })
            ->when($request->search, function ($query, $search) use ($source) {
                $query->where(function ($query) use ($search, $source) {
                    $query->whereHas('translations', function ($query) use ($search) {
                        $query->where('title', 'like', "%{$search}%");
                    })
                    ->orWhereHas('definitions', function ($query) use ($search, $source) {
                        $query->where('definition', 'like', "%{$search}%")
                            ->whereHas('sourceEdition', function ($query) use ($source) {
                                $query->where('source_id', $source->id);
                            });
                    });
                });
            })
            ->with([
                'translations',
                'definitions' => function ($query) use ($source) {
                    $query->whereHas('sourceEdition', function ($query) use ($source) {
                        $query->where('source_id', $source->id);
                    });
                },
            ])
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('PublicDictionaries/Show', [
            'dictionary' => $source,
            'terms' => $terms,
            'filters' => [
                'search' => $request->search,
            ],
        ]);
    }
}