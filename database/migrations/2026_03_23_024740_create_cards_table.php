<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users');
            $table->string('code');
            $table->string('condition')->default('NM')->options(['M', 'NM', 'SP', 'MP', 'HP', 'D']);
            $table->string('type')->default('normal')->options(['normal', 'promo', 'reverse', 'foil']);
            $table->string('language')->default('portuguese')->options(['english', 'spanish', 'japonese', 'portuguese']);
            $table->integer('amount')->default(1);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cards');
    }
};
