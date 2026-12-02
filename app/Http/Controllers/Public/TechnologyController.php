<?php 
namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Domain\Technologies\Models\Technology;
use App\Domain\TechnologyCategories\Models\TechnologyCategory;
use Inertia\Inertia;
use Inertia\Response;

class TechnologyController extends Controller
{
    public function getByCategory(?int $categoryId = null): Response
    {

        $category = $categoryId
            ? TechnologyCategory::query()
                ->with('translations')
                ->findOrFail($categoryId)
            : null;

        $technologies = Technology::query()
            ->with('translations')
            ->when($categoryId, function ($query) use ($categoryId) {
                $query->where('category_id', $categoryId);
            })
            ->paginate(12)
            ->withQueryString();

        $categories = TechnologyCategory::query()
            ->with('translations')
            ->when($categoryId, function ($query) use ($categoryId) {
                $query->where('id', '!=', $categoryId);
            })
            ->get();
        
            

        return Inertia::render('PublicTechnologies/ByCategory', [
            'category' => $category,
            'technologies' => $technologies,
            'categories' => $categories,
        ]);
    }
}