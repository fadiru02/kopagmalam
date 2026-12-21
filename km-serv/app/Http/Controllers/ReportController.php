<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function daily(Request $request)
    {
        $from = $request->string('from', now()->startOfDay()->toDateString());
        $to = $request->string('to', now()->toDateString());

        $orders = Order::whereBetween('created_at', [$from . ' 00:00:00', $to . ' 23:59:59'])
            ->whereIn('status', ['paid', 'processing', 'completed'])
            ->get();

        $series = $orders->groupBy(fn ($order) => $order->created_at->toDateString())
            ->map(fn ($group, $date) => [
                'date' => $date,
                'revenue' => $group->sum('total'),
                'orders' => $group->count(),
            ])
            ->values();

        return response()->json([
            'data' => [
                'summary' => [
                    'revenue' => $orders->sum('total'),
                    'orders' => $orders->count(),
                    'aov' => $orders->count() > 0 ? (int) round($orders->sum('total') / $orders->count()) : 0,
                ],
                'series' => $series,
            ],
        ]);
    }

    public function topProducts(Request $request)
    {
        $from = $request->string('from', now()->startOfMonth()->toDateString());
        $to = $request->string('to', now()->toDateString());
        $limit = $request->integer('limit', 5);

        $items = OrderItem::whereHas('order', function ($query) use ($from, $to) {
            $query->whereBetween('created_at', [$from . ' 00:00:00', $to . ' 23:59:59'])
                ->whereIn('status', ['paid', 'processing', 'completed']);
        })
            ->selectRaw('product_id, product_name as name, SUM(quantity) as qty, SUM(line_total) as revenue')
            ->groupBy('product_id', 'product_name')
            ->orderByDesc('qty')
            ->limit($limit)
            ->get();

        return response()->json(['data' => $items]);
    }
}
