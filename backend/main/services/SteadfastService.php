<?php

namespace App\Services;

use SteadFast\SteadFastCourierLaravelPackage\Facades\SteadfastCourier;

class SteadfastService
{
    public function createOrder(array $orderData)
    {
        return SteadfastCourier::order()->create($orderData);
    }

    public function trackOrder(string $trackingNumber)
    {
        return SteadfastCourier::order()->track($trackingNumber);
    }

    public function getAreas()
    {
        return SteadfastCourier::order()->areas();
    }

    public function getCities()
    {
        return SteadfastCourier::order()->cities();
    }
}