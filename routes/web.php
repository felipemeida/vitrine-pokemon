<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\ShowcaseController;
use App\Http\Controllers\CardController;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('showcase', [ShowcaseController::class, 'index'])->name('showcase');
    Route::get('cards', [CardController::class, 'index'])->name('cards.index');
});

require __DIR__.'/settings.php';
