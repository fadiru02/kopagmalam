<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::with('items', 'cashier');

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }
        if ($request->filled('from')) {
            $query->whereDate('created_at', '>=', $request->string('from'));
        }
        if ($request->filled('to')) {
            $query->whereDate('created_at', '<=', $request->string('to'));
        }

        $orders = $query->latest()->paginate($request->integer('per_page', 20));

        return response()->json([
            'data' => $orders->items(),
            'meta' => [
                'current_page' => $orders->currentPage(),
                'last_page' => $orders->lastPage(),
                'total' => $orders->total(),
            ],
        ]);
    }

    public function show(string $orderCode)
    {
        $order = Order::with('items', 'cashier')->where('order_code', $orderCode)->firstOrFail();

        return response()->json(['data' => $order]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'customer_name' => 'nullable|string|max:255',
            'whatsapp' => 'nullable|string|max:30',
            'pickup_method' => 'required|in:pickup,dine-in',
            'payment_method' => 'required|in:cash,qris,card,midtrans',
            'note' => 'nullable|string',
            'paid_amount' => 'nullable|integer|min:0',
            'pay_now' => 'nullable|boolean',
            'cashier_id' => 'nullable|exists:users,id',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.serving' => 'nullable|string',
        ]);

        $order = DB::transaction(function () use ($data, $request) {
            $subtotal = 0;
            $orderItems = [];

            foreach ($data['items'] as $item) {
                $product = Product::findOrFail($item['product_id']);
                $quantity = (int) $item['quantity'];
                $lineTotal = $product->price * $quantity;
                $subtotal += $lineTotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'unit_price' => $product->price,
                    'quantity' => $quantity,
                    'serving' => $item['serving'] ?? null,
                    'line_total' => $lineTotal,
                ];
            }

            $serviceFee = 2000;
            $total = $subtotal + $serviceFee;

            $payNow = (bool) ($data['pay_now'] ?? false);
            $status = $payNow ? 'paid' : 'pending';
            $paidAmount = $data['paid_amount'] ?? null;
            $changeAmount = null;
            if ($payNow && $paidAmount !== null) {
                $changeAmount = max(0, $paidAmount - $total);
            }

            $cashierId = $data['cashier_id'] ?? ($request->user()?->id);

            $order = Order::create([
                'order_code' => $this->generateOrderCode(),
                'customer_name' => $data['customer_name'] ?? null,
                'whatsapp' => $data['whatsapp'] ?? null,
                'pickup_method' => $data['pickup_method'],
                'payment_method' => $data['payment_method'],
                'status' => $status,
                'subtotal' => $subtotal,
                'service_fee' => $serviceFee,
                'total' => $total,
                'paid_amount' => $paidAmount,
                'change_amount' => $changeAmount,
                'cashier_id' => $cashierId,
                'note' => $data['note'] ?? null,
            ]);

            foreach ($orderItems as $item) {
                $order->items()->create($item);
            }

            return $order->load('items', 'cashier');
        });

        return response()->json(['data' => $order], 201);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $data = $request->validate([
            'status' => 'required|in:pending,paid,processing,completed,cancelled,refunded',
        ]);

        $order->update(['status' => $data['status']]);

        return response()->json(['data' => $order->fresh()->load('items', 'cashier')]);
    }

    private function generateOrderCode(): string
    {
        do {
            $code = 'KM-' . random_int(1000, 9999);
        } while (Order::where('order_code', $code)->exists());

        return $code;
    }
}
