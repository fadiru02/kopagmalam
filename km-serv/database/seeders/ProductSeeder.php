<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $kopi = Category::where('slug', 'kopi')->first();
        $nonKopi = Category::where('slug', 'non-kopi')->first();
        $pastry = Category::where('slug', 'pastry')->first();

        $products = [
            ['category_id' => $kopi->id, 'name' => 'Kopi Senja', 'slug' => 'kopi-senja', 'description' => 'Espresso dengan susu steamed dan hint karamel.', 'price' => 28000, 'stock' => 24, 'min_stock' => 5, 'is_active' => true, 'image_url' => 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80', 'prep_time' => '10-15 menit', 'serving_options' => ['hot', 'iced']],
            ['category_id' => $kopi->id, 'name' => 'Espresso Hitam', 'slug' => 'espresso-hitam', 'description' => 'Shot espresso pekat dengan crema tebal.', 'price' => 22000, 'stock' => 30, 'min_stock' => 5, 'is_active' => true, 'image_url' => 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=900&q=80', 'prep_time' => '5-8 menit', 'serving_options' => ['hot']],
            ['category_id' => $kopi->id, 'name' => 'Latte Vanila', 'slug' => 'latte-vanila', 'description' => 'Latte creamy dengan sirup vanila natural.', 'price' => 32000, 'stock' => 18, 'min_stock' => 5, 'is_active' => true, 'image_url' => 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80', 'prep_time' => '10-15 menit', 'serving_options' => ['hot', 'iced']],
            ['category_id' => $nonKopi->id, 'name' => 'Matcha Latte', 'slug' => 'matcha-latte', 'description' => 'Matcha premium dengan susu oat.', 'price' => 30000, 'stock' => 15, 'min_stock' => 5, 'is_active' => true, 'image_url' => 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80', 'prep_time' => '8-12 menit', 'serving_options' => ['hot', 'iced']],
            ['category_id' => $nonKopi->id, 'name' => 'Cokelat Hangat', 'slug' => 'cokelat-hangat', 'description' => 'Cokelat pekat dengan susu steamed.', 'price' => 26000, 'stock' => 20, 'min_stock' => 5, 'is_active' => true, 'image_url' => 'https://images.unsplash.com/photo-1542990253-a781e04c0082?auto=format&fit=crop&w=900&q=80', 'prep_time' => '8-10 menit', 'serving_options' => ['hot']],
            ['category_id' => $pastry->id, 'name' => 'Croissant Butter', 'slug' => 'croissant-butter', 'description' => 'Croissant renyah berlapis mentega.', 'price' => 25000, 'stock' => 12, 'min_stock' => 4, 'is_active' => true, 'image_url' => 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80', 'prep_time' => '5 menit', 'serving_options' => null],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
