<?php

use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

    Route::get('/users', [UserController::class, 'index'])->name('users');
    Route::put('/users/{user}/update', [UserController::class, 'update'])->name('users.update');