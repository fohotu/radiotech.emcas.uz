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
            [
                'name' => 'Demo User',
                'email' => 'user@example.com',
                'role' => 'user',
            ],
            [
                'name' => 'Demo Editor',
                'email' => 'editor@example.com',
                'role' => 'editor',
            ],
            [
                'name' => 'Demo Admin',
                'email' => 'admin@example.com',
                'role' => 'admin',
            ],
        ];

        foreach ($users as $data) {
            User::updateOrCreate(
                ['email' => $data['email']],
                [
                    'name' => $data['name'],
                    'role' => $data['role'],
                    'password' => Hash::make('password'),
                    'email_verified_at' => now(),
                ]
            );
        }

        $this->command->info('3 demo users created successfully.');
    }
}
