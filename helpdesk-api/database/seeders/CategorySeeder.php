<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;
class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
     Category::insert([
        [
            'name' => 'Software',
            'status' => true
        ],
        [
            'name' => 'Hardware',
            'status' => true
        ],
        [
            'name' => 'Network',
            'status' => true
        ],
        [
            'name' => 'Email',
            'status' => true
        ],
        [
            'name' => 'Server',
            'status' => true
        ]
    ]);

    }
}
