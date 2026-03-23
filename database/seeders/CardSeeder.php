<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Card;

class CardSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        $user = User::first();
        $numberOfCards = 50;
        for ($i = 0; $i < $numberOfCards; $i++) {
            Card::create([
                'user_id' => $user->id,
                'code' => 'swsh3-' . $i + 1,
                'condition' => 'NM',
                'type' => 'normal',
                'language' => 'portuguese',
                'amount' => 1,
            ]);
        }
    }
}
