<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    /**
     * Display the cart page.
     */
    public function index(Request $request)
    {
        $cart = session('cart', []);
        $cartItems = $this->resolveCartItems($cart);

        return Inertia::render('Cart', [
            'cartItems' => $cartItems,
            'summary'   => $this->calculateSummary($cartItems),
        ]);
    }

    /**
     * Add product to cart.
     */
    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'ml'         => 'required|integer',
            'qty'        => 'required|integer|min:1',
        ]);

        $cart = session('cart', []);
        $key  = $request->product_id . '-' . $request->ml;

        if (isset($cart[$key])) {
            $cart[$key]['qty'] += $request->qty;
        } else {
            $product = Product::findOrFail($request->product_id);
            $size = collect($product->sizes)->firstWhere('ml', $request->ml);

            $cart[$key] = [
                'product_id' => $product->id,
                'name'       => $product->name,
                'conc'       => $product->concentration,
                'ml'         => $request->ml,
                'price'      => $size['price'] ?? $product->base_price,
                'qty'        => $request->qty,
                'image_key'  => $product->image_key,
            ];
        }

        session(['cart' => $cart]);

        return back()->with('toast', [
            'message' => $request->input('name', 'Item') . ' added to bag',
            'type'    => 'success',
        ]);
    }

    /**
     * Update cart item quantity.
     */
    public function update(Request $request)
    {
        $request->validate([
            'key' => 'required|string',
            'qty' => 'required|integer|min:0',
        ]);

        $cart = session('cart', []);

        if ($request->qty < 1) {
            unset($cart[$request->key]);
        } elseif (isset($cart[$request->key])) {
            $cart[$request->key]['qty'] = $request->qty;
        }

        session(['cart' => $cart]);

        return back();
    }

    /**
     * Remove item from cart.
     */
    public function remove(Request $request)
    {
        $request->validate(['key' => 'required|string']);

        $cart = session('cart', []);
        unset($cart[$request->key]);
        session(['cart' => $cart]);

        return back();
    }

    /**
     * Resolve cart array into enriched items.
     */
    private function resolveCartItems(array $cart): array
    {
        return collect($cart)->map(function ($item, $key) {
            return array_merge($item, [
                'key'        => $key,
                'line_total' => $item['price'] * $item['qty'],
            ]);
        })->values()->toArray();
    }

    /**
     * Calculate cart summary.
     */
    private function calculateSummary(array $items): array
    {
        $subtotal = collect($items)->sum('line_total');
        $shipping = $subtotal >= 150 ? 0 : 15;
        $total    = $subtotal + $shipping;

        return compact('subtotal', 'shipping', 'total');
    }
}
