<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class CardController extends Controller
{
    public function index()
    {
        return Inertia::render('cards/index', [
            'cards' => [
                'code' => '1234567890',
                'condition' => 'NM',
                'type' => 'normal',
                'language' => 'portuguese',
            ],
        ]);
    }
}
