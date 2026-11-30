<?php 
namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Domain\Terms\Models\Term;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;


class SearchController extends Controller
{
    public function index(Request $request): Response
    {
        $language = in_array(
            $request->input('language'),
            ['ru', 'uz', 'en'],
            true
        )
            ? $request->input('language')
            : 'ru';

        $search = $request->input('search');

        $category = $request->input('category');

        $terms = Term::query()
            ->with([
                'translations' => function ($query) use ($language) {
                    $query->where('language_code', $language);
                },
                'definitions' => function ($query) use ($language) {
                    $query->where('language_code', $language)
                        ->where('is_preferred', true)
                        ->with('sourceEdition.source');
                },
            ])
            ->where('status', 'published')
            ->whereHas('translations', function ($query) use ($language) {
                $query->where('language_code', $language);
            })
            ->when($search, function ($query, $search) use ($language) {
                $query->where(function ($query) use ($search, $language) {
                    $query->whereHas('translations', function ($query) use ($search, $language) {
                        $query->where('language_code', $language)
                            ->where('title', 'like', "%{$search}%");
                    })
                    ->orWhereHas('definitions', function ($query) use ($search, $language) {
                        $query->where('language_code', $language)
                            ->where('definition', 'like', "%{$search}%");
                    });
                });
            })
            ->when($category, function ($query, $category) {
                $query->where('technology_category_id', $category);
            })
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('PublicSearch/Index', [
            'terms' => $terms,
            'filters' => [
                'search' => $search,
                'language' => $language,
                'category' => $category,
            ],
        ]);
    }
}