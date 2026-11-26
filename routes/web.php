<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\Admin\TermController;
use App\Http\Controllers\Admin\SourceController;
use App\Http\Controllers\Admin\TechnologyController;
use App\Http\Controllers\Admin\TechnologyCategoryController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\MediaController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Public\HomeController;

//use App\Models\User;
use App\Domain\Users\Models\User;
use Illuminate\Support\Facades\Auth;


Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');


/*

  'dsn' => 'mysql:host=127.0.0.1;dbname=term3;unix_socket=localhost:/var/mysql/mysql.sock',
    'username' => 'root',
    //'password' => '2246191fa',
    'password'=>'emcas4032019',

*/


Route::get('/home', [HomeController::class, 'index'])
    ->name('home');

 
/*
   
Route::get('/terms', fn () => Inertia::render('Terms/Index'))
    ->name('terms.index');

Route::get('/terms', fn () => Inertia::render('Terms/Index'))
    ->name('terms.index');

Route::get('/terms/{id}', fn (int $id) => Inertia::render('Terms/Show', [
    'id' => $id,
]))
    ->whereNumber('id')
    ->name('terms.show');

Route::get('/categories', fn () => Inertia::render('Categories/Index'))
    ->name('categories.index');

Route::get('/categories/{id}', fn (int $id) => Inertia::render('Categories/Show', [
    'id' => $id,
]))
    ->whereNumber('id')
    ->name('categories.show');

Route::get('/sources', fn () => Inertia::render('Sources/Index'))
    ->name('sources.index');

Route::get('/about', fn () => Inertia::render('About'))
    ->name('about');

    */

 Route::get('/', [HomeController::class, 'index'])
        ->name('admin.dashboard');


Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', DashboardController::class)->name('dashboard');

   Route::get('/terms', [TermController::class, 'index'])
    ->name('terms.index'); 

   Route::get('/terms/create', [TermController::class, 'create'])
    ->name('terms.create');

    Route::post('/terms', [TermController::class, 'store'])
    ->name('terms.store');

    Route::put('/terms/{term}',[TermController::class, 'update'])
    ->name('terms.update');
    
    Route::delete('/terms/{term}', [TermController::class, 'destroy'])
    ->name('terms.destroy');

    Route::get('/terms/{term}/edit', [TermController::class, 'edit'])
        ->name('terms.edit');    

    Route::post('terms/{id}/restore', [TermController::class, 'restore'])
        ->name('terms.restore');

    //Source
    Route::get('/source', [SourceController::class, 'index'])
    ->name('source.index');   
    
     Route::post('/source', [SourceController::class, 'store'])
    ->name('source.store');

    Route::put('/source/{source}',[SourceController::class, 'update'])
    ->name('source.update');

    Route::delete('/source/{source}', [SourceController::class, 'destroy'])
    ->name('source.destroy');

    //Technologie
    Route::get('/technologies', [TechnologyController::class, 'index'])
    ->name('technologies.index');

    Route::post('/technologies', [TechnologyController::class, 'store'])
    ->name('technologies.store');

    Route::put('/technologies/{technology}', [TechnologyController::class, 'update'])
    ->name('technologies.update');

    Route::delete('/technologies/{technology}', [TechnologyController::class, 'destroy'])
    ->name('technologies.destroy');

    Route::get('/technology-categories',[TechnologyCategoryController::class, 'index'])
     ->name('technology-categories.index');

    Route::post('/technology-categories',[TechnologyCategoryController::class, 'store'])
    ->name('technology-categories.store');

    Route::put('/technology-categories/{technologyCategory}',[TechnologyCategoryController::class, 'update'])
    ->name('technology-categories.update');

    Route::delete('/technology-categories/{technologyCategory}',[TechnologyCategoryController::class, 'destroy'])
    ->name('technology-categories.destroy');

    Route::post('/technologies/{technology}/attach-media',[TechnologyController::class, 'attachMedia'])->name('technologies.attach-media');
   //technologies/1/attach-media


    Route::get('/users', [UserController::class, 'index'])->name('users.index');
    Route::post('/users', [UserController::class, 'store'])->name('users.store');
    Route::put('/users/{user}', [UserController::class, 'update'])->name('users.update');
    Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');


    Route::put('/users/{user}/update-info', [UserController::class, 'updateInfo'])->name('users.update-info');
    Route::put('/users/{user}/update-password', [UserController::class, 'updatePassword'])->name('users.update-password');
    Route::put('/users/{user}/update-role', [UserController::class, 'updateRole'])->name('users.update-role');
    Route::put('/users/{user}/update-status', [UserController::class, 'updateStatus'])->name('users.update-status');
    Route::post('/users/language', [UserController::class, 'updateLanguage'])->name('user.language.update');
    
    //MediaUploader

    Route::post('/media/{modelType}/{modelId}',[MediaController::class, 'store'])->name('admin.media.store');
    Route::delete('/media/{media}',[MediaController::class, 'destroy'])->name('admin.media.destroy');
    Route::get('/media',[MediaController::class, 'index']);
    Route::post('/media', [MediaController::class, 'store'])->name('media.store');
    Route::delete('/media/{media}', [MediaController::class, 'destroy'])->name('media.destroy');
    Route::get('/technologies/{technology}/edit',[TechnologyController::class, 'edit'])->name('admin.technologies.edit');
    
   

});


//Route::middleware('auth')->group(function () {
   Route::get('/fake-login', function () {
        abort_unless(app()->environment('local'), 404);

        $user = User::where('email', 'admin@example.com')->firstOrFail();

        Auth::login($user);

        request()->session()->regenerate();

        return redirect('/dashboard');
        
    });


    /*
    Route::get('/media-make',function(){
       App\Domain\Media\Models\MediaLibrary::firstOrCreate(
            ['id' => 1],
            ['name' => 'Global Media Library']
        );
    });
    */

//});



