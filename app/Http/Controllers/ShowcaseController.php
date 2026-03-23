<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Models\Card;

class ShowcaseController extends Controller
{
    public function index()
    {
        return Inertia::render('showcase', [
            'cards' => Card::paginate(12),
        ]);
    }
}
