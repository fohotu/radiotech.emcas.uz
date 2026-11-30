<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Domain\Users\Models\User;
use App\Domain\Users\Actions\CreateUser;
use App\Domain\Users\Actions\UpdateUser;
use App\Domain\Users\Actions\DeleteUser;
use App\Domain\Users\Actions\UpdateUserStatus;
use App\Http\Requests\Users\StoreUserRequest;
use App\Http\Requests\Users\UpdateUserRequest;
use App\Http\Requests\Users\UpdateUserStatusRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;


use App\Domain\Users\Actions\UpdateUserInfo;
use App\Domain\Users\Actions\UpdateUserPassword;
use App\Domain\Users\Actions\UpdateUserRole;

use App\Http\Requests\Users\UpdateUserInfoRequest;
use App\Http\Requests\Users\UpdateUserPasswordRequest;
use App\Http\Requests\Users\UpdateUserRoleRequest;

use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $users = User::query()
            ->select('id', 'name', 'email', 'role', 'created_at','status')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

           
        return Inertia::render('Users/Index', [
            'users' => $users,
            'filters' => $request->only('search'),
        ]);

    }



    public function index2(Request $request): Response
    {
        $language = in_array($request->language, ['ru', 'uz', 'en'])
            ? $request->language
            : 'ru';

        $categoryId = $request->filled('category')
            ? $request->integer('category')
            : null;

        // Categories
        $categories = DB::table('categories as c')
            ->leftJoin('category_translations as ct', function ($join) use ($language) {
                $join->on('ct.category_id', '=', 'c.id')
                    ->where('ct.language_code', '=', $language);
            })
            ->where('c.status', 'active')
            ->whereNull('c.deleted_at')
            ->select([
                'c.id',
                'c.slug',
                'ct.title as name',
            ])
            ->orderBy('c.sort_order')
            ->get();

        // Preferred definitions for selected language
        $definitions = DB::table('term_definitions')
            ->select('term_id', DB::raw('MAX(id) as definition_id'))
            ->where('language_code', $language)
            ->where('is_preferred', true)
            ->groupBy('term_id');

        // Terms
        $terms = DB::table('terms as t')
            ->join('term_translations as tt', function ($join) use ($language) {
                $join->on('tt.term_id', '=', 't.id')
                    ->where('tt.language_code', '=', $language);
            })
            ->leftJoin('term_translations as en', function ($join) {
                $join->on('en.term_id', '=', 't.id')
                    ->where('en.language_code', '=', 'en');
            })
            ->leftJoin('category_term as ct', 'ct.term_id', '=', 't.id')
            ->leftJoin('categories as c', 'c.id', '=', 'ct.category_id')
            ->leftJoin('category_translations as cat', function ($join) use ($language) {
                $join->on('cat.category_id', '=', 'c.id')
                    ->where('cat.language_code', '=', $language);
            })
            ->leftJoinSub($definitions, 'preferred', function ($join) {
                $join->on('preferred.term_id', '=', 't.id');
            })
            ->leftJoin('term_definitions as td', 'td.id', '=', 'preferred.definition_id')
            ->leftJoin('source_editions as se', 'se.id', '=', 'td.source_edition_id')
            ->leftJoin('sources as s', 's.id', '=', 'se.source_id')
            ->where('t.status', 'published')
            ->whereNull('t.deleted_at')
            ->when($categoryId, function ($query) use ($categoryId) {
                $query->where('c.id', $categoryId);
            })
            ->select([
                't.id',
                't.uuid',
                'tt.title as term',
                'en.title as en',
                'cat.title as category',
                'c.id as category_id',
                'td.definition',
                's.title as source',
                't.status',
                't.updated_at',
            ])
            ->orderBy('tt.title');

        $terms = $terms
            ->paginate(12)
            ->withQueryString()
            ->through(function ($item) {
                return [
                    'id' => $item->id,
                    'uuid' => $item->uuid,
                    'term' => $item->term,
                    'en' => $item->en,
                    'category' => $item->category,
                    'category_id' => $item->category_id,
                    'definition' => $item->definition,
                    'source' => $item->source ?? 'Не указан',
                    'status' => 'Проверено',
                    'updated' => $item->updated_at
                        ? \Carbon\Carbon::parse($item->updated_at)->format('d.m.Y')
                        : null,
                ];
            });

        return Inertia::render('Public/Index', [
            'terms' => $terms,
            'categories' => $categories,
            'filters' => [
                'category' => $categoryId,
                'language' => $language,
            ],
        ]);
    }


    public function store(StoreUserRequest $request,CreateUser $action): RedirectResponse {
        $action->execute($request->validated());
        return back()->with('success', 'User created successfully.');
    }

    public function update(UpdateUserRequest $request,User $user,UpdateUser $action): RedirectResponse {
        $data = $request->validated();
        if (empty($data['password'])) {
            unset($data['password']);
        }
        $action->execute($user, $data);
        return back()->with('success', 'User updated successfully.');
    }

    public function destroy(User $user,DeleteUser $action): RedirectResponse {
        $action->execute($user);
        return back()->with('success', 'User deleted successfully.');
    }





    public function updateInfo(UpdateUserInfoRequest $request,User $user,UpdateUserInfo $action): RedirectResponse 
    {
        $action->execute($user, $request->validated());
        return back()->with('success', 'User information updated successfully.');
    }

    public function updatePassword(
        UpdateUserPasswordRequest $request,
        User $user,
        UpdateUserPassword $action
    ): RedirectResponse {
        $action->execute(
            $user,
            $request->validated('password')
        );

        return back()->with('success', 'Password updated successfully.');
    }

    public function updateRole(UpdateUserRoleRequest $request,User $user,UpdateUserRole $action): RedirectResponse {
        $action->execute(
            $user,
            $request->validated('role')
        );

        return back()->with('success', 'User role updated successfully.');
    }


     public function updateStatus(UpdateUserStatusRequest $request,User $user,UpdateUserStatus $action): RedirectResponse {
        $action->execute(
            $user,
            $request->validated('status')
        );

        return back()->with('success', 'User status updated successfully.');
    }


    public function updateLanguage(Request $request)
    {
        $request->validate([
            'language' => ['required', 'string', 'in:uz,ru,en'],
        ]);

        $user = $request->user();

        $user->language = $request->language;
        $user->save();

        return response()->json([
            'success' => true,
            'language' => $user->language,
        ]);
    }

}