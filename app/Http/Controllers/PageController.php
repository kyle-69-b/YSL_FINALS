<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;

class PageController extends Controller
{
    /**
     * Landing / Home page
     */
    public function landing()
    {
        $featuredProducts = Product::active()->take(4)->get();

        $categories = [
            [
                'name'   => 'Fresh & Aromatic',
                'family' => 'Fresh Aromatic',
                'count'  => Product::active()->ofFamily('Fresh Aromatic')->count(),
            ],
            [
                'name'   => 'Woody & Intense',
                'family' => 'Woody Aromatic',
                'count'  => Product::active()->ofFamily('Woody Aromatic')->count(),
            ],
            [
                'name'   => 'Oriental & Dark',
                'family' => 'Woody Oriental',
                'count'  => Product::active()->ofFamily('Woody Oriental')->count(),
            ],
        ];

        return Inertia::render('Landing', [
            'featuredProducts' => $featuredProducts,
            'categories'       => $categories,
        ]);
    }
}
