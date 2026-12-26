<?php
namespace App\Http\Controllers\Public;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\App;

class LocaleController extends Controller
{
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'locale' => ['required', 'in:uz,ru,en'],
        ]);

        session(['locale' => $validated['locale']]);
        app()->setLocale($validated['locale']);
      //  App::setLocale($validated['locale']);

        return back();
    }
}