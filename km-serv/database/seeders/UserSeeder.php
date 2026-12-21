<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            ['name' => 'Admin', 'email' => 'admin@kopagmalam.id', 'password' => 'password', 'role' => 'admin'],
            ['name' => 'Manager', 'email' => 'manager@kopagmalam.id', 'password' => 'password', 'role' => 'manager'],
            ['name' => 'Kasir', 'email' => 'kasir@kopagmalam.id', 'password' => 'password', 'role' => 'cashier'],
        ];

        foreach ($users as $user) {
            User::create([
                'name' => $user['name'],
                'email' => $user['email'],
                'password' => Hash::make($user['password']),
                'role' => $user['role'],
            ]);
        }
    }
}
