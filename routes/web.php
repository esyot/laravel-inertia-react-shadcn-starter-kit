<?php

use App\Http\Controllers\RBAC\RoleAndPermissionController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect('/login');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');


    Route::get('/rbac/roles', [RoleAndPermissionController::class, 'roles'])->name('rbac.roles');
    Route::get('/rbac/user-roles', [RoleAndPermissionController::class, 'userRoles'])->name('rbac.user_roles');
    Route::put('/rbac/user-roles/{user}/update-roles', [RoleAndPermissionController::class, 'updateUserRoles'])->name('rbac.update_roles');

    Route::get('/users', [UserController::class, 'index'])->name('users');
});

require __DIR__.'/settings.php';
