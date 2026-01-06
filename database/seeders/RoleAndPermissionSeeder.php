<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class RoleAndPermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
     
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

    
        $roles = [
            ['id' => 1, 'name' => 'super-admin'],
            ['id' => 2, 'name' => 'admin'],
            ['id' => 3, 'name' => 'user'],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['id' => $role['id']],
                [
                    'name' => $role['name'],
                    'guard_name' => 'web',
                ]
            );
        }

    
        $permissions = [
            ['id' => 1, 'name' => 'view dashboard'],
            ['id' => 2, 'name' => 'manage users'],
            ['id' => 3, 'name' => 'manage roles'],
            ['id' => 4, 'name' => 'manage permissions'],
        ];

        foreach ($permissions as $permission) {
            Permission::updateOrCreate(
                ['id' => $permission['id']],
                [
                    'name' => $permission['name'],
                    'guard_name' => 'web',
                ]
            );
        }

      
        $role_has_permission = [
            [
                'role_id' => 1,
                'permissions' => [1, 2, 3, 4],
            ],
            [
                'role_id' => 2,
                'permissions' => [1, 2, 3, 4],
            ],
            [
                'role_id' => 3,
                'permissions' => [1],
            ],
        ];

        foreach ($role_has_permission as $role) {
            $roleModel = Role::findById($role['role_id'], 'web');

            $permissionModels = Permission::whereIn('id', $role['permissions'])->get();

            $roleModel->syncPermissions($permissionModels);
        }
    }
}
