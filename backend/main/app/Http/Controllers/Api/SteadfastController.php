<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\SteadfastService;

class SteadfastController extends Controller
{
     protected $steadfastService;

    public function __construct(SteadfastService $steadfastService)
    {
        $this->steadfastService = $steadfastService;
    }

    public function createOrder(Request $request)
    {
        $validated = $request->validate([
            'invoice' => 'required|string',
            'recipient_name' => 'required|string',
            'recipient_phone' => 'required|string',
            'recipient_address' => 'required|string',
            'cod_amount' => 'required|numeric',
            'weight' => 'required|numeric',
            // add other required fields
        ]);

        $response = $this->steadfastService->createOrder($validated);

        return response()->json($response);
    }

    public function trackOrder($trackingNumber)
    {
        $response = $this->steadfastService->trackOrder($trackingNumber);
        
        return response()->json($response);
    }

    public function getAreas()
    {
        $response = $this->steadfastService->getAreas();
        
        return response()->json($response);
    }

    public function getCities()
    {
        $response = $this->steadfastService->getCities();
        
        return response()->json($response);
    }
}
