<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Kopi', 'slug' => 'kopi', 'sort_order' => 1],
            ['name' => 'Non Kopi', 'slug' => 'non-kopi', 'sort_order' => 2],
            ['name' => 'Pastry', 'slug' => 'pastry', 'sort_order' => 3],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
