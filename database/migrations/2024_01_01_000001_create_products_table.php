<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('concentration');       // e.g. "Eau de Toilette"
            $table->string('family');              // e.g. "Fresh Aromatic"
            $table->text('description')->nullable();
            $table->text('story')->nullable();
            $table->string('image_key');           // e.g. "y_edt" — maps to frontend image assets
            $table->decimal('base_price', 10, 2);
            $table->integer('stock')->default(0);
            $table->boolean('available')->default(true);
            $table->json('sizes');                 // [{ml: 60, price: 98}, ...]
            $table->string('notes_top')->nullable();
            $table->string('notes_heart')->nullable();
            $table->string('notes_base')->nullable();
            $table->text('ingredients')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
