<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'name',
        'concentration',
        'family',
        'description',
        'story',
        'image_key',
        'base_price',
        'stock',
        'available',
        'sizes',           // JSON: [{ml: 60, price: 98}, {ml: 100, price: 135}]
        'notes_top',
        'notes_heart',
        'notes_base',
        'ingredients',
    ];

    protected $casts = [
        'sizes'     => 'array',
        'available' => 'boolean',
        'base_price' => 'decimal:2',
    ];

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * Scope: only visible products
     */
    public function scopeActive($query)
    {
        return $query->where('available', true);
    }

    /**
     * Scope: filter by family/category
     */
    public function scopeOfFamily($query, ?string $family)
    {
        if ($family) {
            return $query->where('family', $family);
        }
        return $query;
    }

    /**
     * Scope: search by name
     */
    public function scopeSearch($query, ?string $search)
    {
        if ($search) {
            return $query->where('name', 'like', "%{$search}%");
        }
        return $query;
    }
}
