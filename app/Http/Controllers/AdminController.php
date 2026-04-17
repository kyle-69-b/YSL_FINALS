<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Admin Dashboard with stats.
     */
    public function dashboard()
    {
        $totalSales    = Order::sum('total');
        $totalOrders   = Order::count();
        $pendingOrders = Order::where('status', 'pending')->count();
        $totalCustomers = Order::distinct('user_id')->count('user_id');
        $lowStock      = Product::where('stock', '>', 0)->where('stock', '<=', 5)->get();
        $outOfStock    = Product::where('stock', 0)->get();

        // Revenue chart data (mock + real latest)
        $chartData = [
            ['month' => 'Sep', 'revenue' => 12400],
            ['month' => 'Oct', 'revenue' => 18900],
            ['month' => 'Nov', 'revenue' => 24100],
            ['month' => 'Dec', 'revenue' => 31600],
            ['month' => 'Jan', 'revenue' => 19800],
            ['month' => 'Feb', 'revenue' => $totalSales],
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalSales'     => $totalSales,
                'totalOrders'    => $totalOrders,
                'pendingOrders'  => $pendingOrders,
                'totalCustomers' => $totalCustomers,
                'lowStock'       => $lowStock,
                'outOfStock'     => $outOfStock,
            ],
            'chartData' => $chartData,
        ]);
    }

    /**
     * Admin Products management.
     */
    public function products(Request $request)
    {
        $query = Product::query();

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('family', 'like', "%{$search}%");
            });
        }

        $products = $query->paginate(6);

        return Inertia::render('Admin/Products', [
            'products' => $products,
            'search'   => $search,
        ]);
    }

   public function storeProduct(Request $request)
{
    $request->validate([
        'name'          => 'required|string|max:255',
        'concentration' => 'required|string|max:255',
        'family'        => 'required|string',
        'sizes'         => 'required|array|min:1',
        'sizes.*.ml'    => 'required|numeric|min:1',
        'sizes.*.price' => 'required|numeric|min:1',
        'stock'         => 'required|integer|min:0',
        'description'   => 'nullable|string',
        'image_key'     => 'required|string',
    ]);

    $sizes     = $request->sizes;
    $basePrice = collect($sizes)->min('price');

    Product::create([
        'slug'          => \Str::slug($request->name . '-' . time()),
        'name'          => $request->name,
        'concentration' => $request->concentration,
        'family'        => $request->family,
        'description'   => $request->description,
        'image_key'     => $request->image_key,
        'base_price'    => $basePrice,
        'stock'         => $request->stock,
        'available'     => true,
        'sizes'         => json_encode($sizes),
        'notes_top'     => '—',
        'notes_heart'   => '—',
        'notes_base'    => '—',
    ]);

    ActivityLog::write('product', $request->name . ' was added to the store', auth()->user()->email);

    return back()->with('toast', [
        'message' => $request->name . ' added successfully',
        'type'    => 'success',
    ]);
}

public function updateProduct(Request $request, Product $product)
{
    $request->validate([
        'name'          => 'required|string|max:255',
        'concentration' => 'required|string|max:255',
        'family'        => 'required|string',
        'sizes'         => 'required|array|min:1',
        'sizes.*.ml'    => 'required|numeric|min:1',
        'sizes.*.price' => 'required|numeric|min:1',
        'stock'         => 'required|integer|min:0',
        'description'   => 'nullable|string',
    ]);

    $sizes     = $request->sizes;
    $basePrice = collect($sizes)->min('price');

    $product->update([
        'name'          => $request->name,
        'concentration' => $request->concentration,
        'family'        => $request->family,
        'base_price'    => $basePrice,
        'stock'         => $request->stock,
        'description'   => $request->description,
        'sizes'         => json_encode($sizes),
    ]);

    ActivityLog::write('product', $product->name . ' details were updated', auth()->user()->email);

    return back()->with('toast', [
        'message' => $product->name . ' updated',
        'type'    => 'success',
    ]);
}

    /**
     * Delete a product.
     */
    public function deleteProduct(Product $product)
    {
        $name = $product->name;
        $product->delete();

        ActivityLog::write('product', $name . ' was permanently deleted', auth()->user()->email);

        return back()->with('toast', [
            'message' => $name . ' deleted',
            'type'    => 'error',
        ]);
    }

    /**
     * Toggle product visibility.
     */
    public function toggleProduct(Product $product)
    {
        $product->update(['available' => !$product->available]);

        ActivityLog::write('product', $product->name . ' was set to ' . ($product->available ? 'visible' : 'hidden'), auth()->user()->email);

        return back()->with('toast', [
            'message' => $product->name . ($product->available ? ' is now visible' : ' is now hidden'),
            'type'    => 'info',
        ]);
    }

    /**
     * Admin Orders list.
     */
    public function orders(Request $request)
    {
        $orders = Order::with('items', 'user')
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('Admin/Orders', [
            'orders' => $orders,
        ]);
    }

    /**
     * Update order status.
     */
    public function updateOrderStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,paid,shipped,completed,cancelled',
        ]);

        $order->update(['status' => $request->status]);

        ActivityLog::write('order', 'Order #' . $order->order_number . ' marked as ' . $request->status, auth()->user()->email);

        return back()->with('toast', [
            'message' => 'Order #' . $order->order_number . ' → ' . ucfirst($request->status),
            'type'    => 'success',
        ]);
    }

    /**
     * Admin Activity Logs.
     */
    public function logs(Request $request)
    {
        $logs = DB::table('activity_logs')
            ->orderBy('created_at', 'desc')
            ->limit(200)
            ->get()
            ->map(fn($log) => [
                'id'        => $log->id,
                'type'      => $log->type,
                'message'   => $log->message,
                'actor'     => $log->actor ?? null,
                'ip'        => $log->ip ?? null,
                'timestamp' => $log->created_at,
            ])
            ->values()
            ->toArray();

        $total = DB::table('activity_logs')->count();

        return Inertia::render('Admin/Logs', [
            'logs' => $logs,
            'meta' => ['hasMore' => $total > 200],
        ]);
    }
}
