<?php

namespace App\Http\Controllers\RBAC;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleAndPermissionController extends Controller
{
    public function roles(){

        return inertia('rbac/roles', [
            'roles' => Inertia::defer(

                function () {
                  return Role::with('permissions')->get();
                }
            ),
            'permissions' => Inertia::defer(
                
                function () {
                    $permissions = Permission::all();
                    
                    return $permissions;
                }
            ),
        ]);
    }


    public function userRoles(Request $request){

        return inertia('rbac/user-roles', [
            'users' => Inertia::defer(

                function () use ($request) {

                    $users = User::with('roles.permissions')
                    ->when($request->search, function ($query, $search) {
                        $query->whereRaw('LOWER(name) LIKE ?', ['%' . strtolower($search) . '%'])
                              ->orWhereRaw('LOWER(email) LIKE ?', ['%' . strtolower($search) . '%']);
                    })
                    ->paginate(10);
                    return $users;
                }
            ),

            'roles' => Inertia::defer(

                function () {
                  return Role::with('permissions')->get();
                }
            ),

            'search' => $request['search'] ?? '',
        ]);
    }

    public function updateUserRoles(User $user, Request $request){

        $user->update($request->all());

        $user->syncRoles($request->roles ?? []);

        return to_route('rbac.user_roles')->with('success', "$user->name's roles updated successfully.");
    }
}
