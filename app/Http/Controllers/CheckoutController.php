<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    /**
     * Checkout page.
     */
    public function index(Request $request)
    {
        $cart = session('cart', []);

        if (empty($cart)) {
            return redirect()->route('cart');
        }

        $cartItems = $this->resolveCartItems($cart);
        $summary   = $this->calculateSummary($cartItems);

        return Inertia::render('Checkout', [
            'cartItems' => $cartItems,
            'summary'   => $summary,
            'user'      => Auth::user(),
        ]);
    }

    /**
     * Place an order.
     */
    public function placeOrder(Request $request)
    {
        $request->validate([
            'first_name'  => 'required|string|max:100',
            'last_name'   => 'required|string|max:100',
            'phone'       => 'required|string|max:30',
            'address'     => 'required|string|max:255',
            'city'        => 'required|string|max:100',
            'region'      => 'nullable|string|max:100',
            'postal_code' => 'required|string|max:20',
            'country'     => 'required|string|max:100',
            'payment'     => 'required|in:cod,bank',
        ]);

        $cart = session('cart', []);

        if (empty($cart)) {
            return back()->withErrors(['cart' => 'Your bag is empty']);
        }

        $cartItems = $this->resolveCartItems($cart);
        $summary   = $this->calculateSummary($cartItems);

        $order = DB::transaction(function () use ($request, $cart, $cartItems, $summary) {
            $order = Order::create([
                'order_number'   => Order::generateOrderNumber(),
                'user_id'        => Auth::id(),
                'customer_name'  => $request->first_name . ' ' . $request->last_name,
                'email'          => Auth::user()->email,
                'phone'          => $request->phone,
                'address'        => $request->address,
                'city'           => $request->city,
                'region'         => $request->region,
                'postal_code'    => $request->postal_code,
                'country'        => $request->country,
                'subtotal'       => $summary['subtotal'],
                'shipping'       => $summary['shipping'],
                'total'          => $summary['total'],
                'payment_method' => $request->payment,
                'status'         => 'pending',
            ]);

            foreach ($cartItems as $item) {
                OrderItem::create([
                    'order_id'      => $order->id,
                    'product_id'    => $item['product_id'],
                    'product_name'  => $item['name'],
                    'concentration' => $item['conc'],
                    'ml'            => $item['ml'],
                    'quantity'      => $item['qty'],
                    'unit_price'    => $item['price'],
                    'total_price'   => $item['line_total'],
                    'image_key'     => $item['image_key'],
                ]);

                // Deduct stock
                Product::where('id', $item['product_id'])
                    ->decrement('stock', $item['qty']);
            }

            return $order;
        });

        // Clear cart
        session()->forget('cart');

        return redirect()->route('order.confirmation', $order);
    }

    private function resolveCartItems(array $cart): array
    {
        return collect($cart)->map(function ($item, $key) {
            return array_merge($item, [
                'key'        => $key,
                'line_total' => $item['price'] * $item['qty'],
            ]);
        })->values()->toArray();
    }

    private function calculateSummary(array $items): array
    {
        $subtotal = collect($items)->sum('line_total');
        $shipping = $subtotal >= 8500 ? 0 : 850; // Free shipping over ₱8,500, otherwise ₱850
        $total    = $subtotal + $shipping;

        return compact('subtotal', 'shipping', 'total');
    }
}
