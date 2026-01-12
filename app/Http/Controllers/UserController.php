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

    public function update(User $user, Request $request){

        $request->validate(
            [
                'name' => 'required|string',
                'email' => 'required|email|unique:users',
            ]
        );
        $user->update([
            'name' => $request['name'],
            'email' => $request['email'],
        ]);

        if(!$user){

            return back()->withErrors([
                'error' => 'There was a problem updating the user!'
            ]);
        }

        return redirect()->back()->with([
            'success' => 'User updated successfully!'
        ]);

    }
}
