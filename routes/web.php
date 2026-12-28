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
use App\Http\Controllers\Public\SearchController;
use App\Http\Controllers\Public\DictionaryController;
use App\Http\Controllers\Public\LocaleController;

use App\Http\Controllers\Public\TechnologyController as P_TechnologyController;

//use App\Models\User;
use App\Domain\Users\Models\User;
use Illuminate\Support\Facades\Auth;

use Symfony\Component\Yaml\Yaml;

/*
Route::get('/', function () {
    return Inertia::render('Home');
   
})->name('home');
*/
Route::get('/', [HomeController::class, 'index'])->name('home');

/**TEST */

Route::get('/orders/archive/test', function () {
    $orderData = [
        'order' => [
            'number' => 'ORD-1001',
            'customer' => 'Тестовый Клиент',
            'amount' => 150.50,
            'currency' => 'USD',
            'status' => 'new',
            'created_at' => now()->toDateTimeString(),
        ],
    ];

    $yamlContent = Yaml::dump($orderData, 4, 2);

    $testDocumentContent = "Тестовый документ по заказу #ORD-1001\nКлиент: Тестовый Клиент\nСумма: 150.50 USD\n";

    $tempDir = storage_path('app/temp-archives');
    if (!is_dir($tempDir)) {
        mkdir($tempDir, 0755, true);
    }

    $zipPath = $tempDir . DIRECTORY_SEPARATOR . 'order-test-' . uniqid() . '.zip';

    $zip = new ZipArchive();
    if ($zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
        abort(500, 'Не удалось создать ZIP-архив.');
    }

    $zip->addFromString('Order/order.yaml', $yamlContent);
    $zip->addFromString('Order/document/test-document.txt', $testDocumentContent);
    $zip->close();

    return response()
        ->download($zipPath, 'Order-ORD-1001.zip')
        ->deleteFileAfterSend(true);

});

/**TEST */

/*

  'dsn' => 'mysql:host=127.0.0.1;dbname=term3;unix_socket=localhost:/var/mysql/mysql.sock',
    'username' => 'root',
    //'password' => '2246191fa',
    'password'=>'emcas4032019',

*/


Route::post('/locale', [LocaleController::class, 'update'])
    ->name('locale.switch');
Route::post('/locale-public', [LocaleController::class, 'updatePublic'])
    ->name('locale-public.switch');

Route::get('/home', [HomeController::class, 'index'])->name('home');

Route::get('/technologies/category/{category}', [P_TechnologyController::class, 'getByCategory'])
    ->name('technologies.category');

Route::get('/technologies', [P_TechnologyController::class, 'getByCategory'])
    ->name('technologies');

Route::get('/search', [SearchController::class, 'index'])->name('search');


// Словари
Route::get('/dictionaries', [DictionaryController::class, 'index'])
    ->name('dictionaries.index');

// Термины выбранного словаря
Route::get('/dictionaries/{source}', [DictionaryController::class, 'show'])
    ->name('dictionaries.show');
 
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



Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [DashboardController::class, 'admin'])->name('dashboard');
});

Route::middleware(['auth', 'role:editor'])->prefix('editor')->name('editor.')->group(function () {
    Route::get('/', [DashboardController::class, 'editor'])->name('dashboard');
});

Route::middleware(['auth', 'role:user'])->prefix('user')->name('user.')->group(function () {
    Route::get('/', [DashboardController::class, 'user'])->name('dashboard');
});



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



use App\Http\Controllers\Auth\LoginController;

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'showLoginForm'])
        ->name('login');

    Route::post('/login', [LoginController::class, 'login'])
        ->name('login.store');
});


Route::post('/logout', [LoginController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

//Route::middleware('auth')->group(function () {



    /*
    Route::get('/media-make',function(){
       App\Domain\Media\Models\MediaLibrary::firstOrCreate(
            ['id' => 1],
            ['name' => 'Global Media Library']
        );
    });
    */

//});



