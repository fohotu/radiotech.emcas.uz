<?php
namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Domain\Terms\Models\Term;
use App\Domain\Technologies\Models\Technology;
use App\Domain\TechnologyCategories\Models\TechnologyCategory;
use App\Domain\Users\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    
 


    public function index(Request $request): Response
    {

        $language = in_array($request->input('language'), ['ru', 'uz', 'en'], true)
            ? $request->input('language')
            : 'ru';
        $search = $request->input('search');
        // Main terms query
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
            // Search by title or definition in selected language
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
            // Only terms with translation in selected language
            ->whereHas('translations', function ($query) use ($language) {
                $query->where('language_code', $language);
            })
            ->latest()
            ->paginate(12)
            ->withQueryString();

        // Statistics
        $stats = [
            'terms' => Term::where('status', 'published')->count(),
            'published' => Term::where('status', 'published')->count(),
            'drafts' => Term::where('status', 'draft')->count(),
            'technologies' => Technology::count(),
            'users' => User::count(),
        ];
        // Recent terms
        $recentTerms = Term::query()
            ->with([
                'translations' => function ($query) use ($language) {
                    $query->where('language_code', $language);
                },
            ])
            ->where('status', 'published')
            ->whereHas('translations', function ($query) use ($language) {
                $query->where('language_code', $language);
            })
            ->latest()
            ->limit(5)
            ->get();


        $categories = TechnologyCategory::query()
            ->with([
                'translations' => function ($query) use ($language) {
                    $query->where('locale', $language);
                },
            ])
            
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->limit(4)
            ->get();
            

        return Inertia::render('PublicHome/Index', [
            'stats' => $stats,
            'terms' => $terms,
            'recentTerms' => $recentTerms,
            'filters' => [
                'search' => $search,
                'language' => $language,
            ],
            'categories'=>$categories,
        ]);

    }

}