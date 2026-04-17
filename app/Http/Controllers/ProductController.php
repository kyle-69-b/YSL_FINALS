<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Shop / Product Listing
     */
    public function index(Request $request)
    {
        $query = Product::active();

        // Search filter
        if ($search = $request->input('search')) {
            $query->search($search);
        }

        // Category filter
        if ($family = $request->input('category')) {
            $query->ofFamily($family);
        }

        // Sort
        $sort = $request->input('sort');
        if ($sort === 'low') {
            $query->orderBy('base_price', 'asc');
        } elseif ($sort === 'high') {
            $query->orderBy('base_price', 'desc');
        } else {
            $query->orderBy('created_at', 'desc');
        }

        $products = $query->paginate(8);

        return Inertia::render('Shop', [
            'products' => $products,
            'filters'  => [
                'search'   => $search,
                'category' => $family,
                'sort'     => $sort,
            ],
            'categories' => [
                'Fresh Aromatic',
                'Woody Aromatic',
                'Floral Oriental',
                'Woody Oriental',
            ],
        ]);
    }

    /**
     * Product Detail
     */
    public function show(Product $product)
    {
        return Inertia::render('ProductDetail', [
            'product' => $product,
        ]);
    }
}
