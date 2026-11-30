<?php 
namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Domain\Technologies\Models\Technology;
use App\Domain\TechnologyCategories\Models\TechnologyCategory;
use Inertia\Inertia;
use Inertia\Response;

class TechnologyController extends Controller
{
    public function getByCategory(int $categoryId): Response
    {
        $category = TechnologyCategory::query()
            ->with('translations')
            ->findOrFail($categoryId);

        $technologies = Technology::query()
            ->where('category_id', $categoryId)
            ->with('translations')
            ->get();

        $categories = TechnologyCategory::query()
            ->with('translations')
            ->where('id', '!=', $categoryId)
            ->get();

        return Inertia::render('PublicTechnologies/ByCategory', [
            'category' => $category,
            'technologies' => $technologies,
            'categories' => $categories,
        ]);
    }
}