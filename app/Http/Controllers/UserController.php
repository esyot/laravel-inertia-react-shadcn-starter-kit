<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index(Request $request){

        return inertia('user-management/users', [
            'users' => Inertia::defer(function ()use($request) {
                $users = User::orderBy('name')
                 ->when($request->search, function ($query, $search) {
                        $query->whereRaw('LOWER(name) LIKE ?', ['%' . strtolower($search) . '%'])
                              ->orWhereRaw('LOWER(email) LIKE ?', ['%' . strtolower($search) . '%']);
                    })
                ->paginate(20);

                return $users;
            }),
            'search' => $request['search'] ?? '',
        ]);
    }
}
