<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\StockMovement;
use Illuminate\Http\Request;

class StockController extends Controller
{
    public function adjust(Request $request)
    {
        $data = $request->validate([
            'product_id' => 'required|exists:products,id',
            'type' => 'required|in:in,out,adjustment',
            'quantity' => 'required|integer|min:1',
            'note' => 'nullable|string',
        ]);

        $product = Product::findOrFail($data['product_id']);

        $movement = StockMovement::create([
            'product_id' => $product->id,
            'type' => $data['type'],
            'quantity' => $data['quantity'],
            'note' => $data['note'] ?? null,
            'user_id' => $request->user()?->id,
        ]);

        if ($data['type'] === 'in') {
            $product->increment('stock', $data['quantity']);
        } elseif ($data['type'] === 'out') {
            $product->decrement('stock', $data['quantity']);
        } else {
            $product->update(['stock' => $data['quantity']]);
        }

        return response()->json(['data' => $movement->load('product', 'user')], 201);
    }

    public function movements(Request $request)
    {
        $query = StockMovement::with('product', 'user');
        if ($request->filled('product_id')) {
            $query->where('product_id', $request->integer('product_id'));
        }

        $movements = $query->latest()->limit($request->integer('limit', 10))->get();

        return response()->json(['data' => $movements]);
    }
}
