<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\SteadfastController;

header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

Route::post('/login-admin', [AuthController::class, 'login']);

Route::middleware('auth:api')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

Route::prefix('steadfast')->group(function () {
    Route::post('/orders', [SteadfastController::class, 'createOrder']);
    Route::get('/orders/track/{trackingNumber}', [SteadfastController::class, 'trackOrder']);
    Route::get('/areas', [SteadfastController::class, 'getAreas']);
    Route::get('/cities', [SteadfastController::class, 'getCities']);
});

Route::post('/forgot-password', [AuthController::class, 'sendResetLinkEmail']);
Route::post('/reset-password', [AuthController::class, 'reset']);


Route::get('/banner', [UserController::class, 'bannerList']);
Route::delete('/banner/{id}', [AdminController::class, 'removeBanner']);

Route::get('/getSubCatalogueList', [AdminController::class, 'getSubCatalogueList']);
Route::get('/getCatalogue', [UserController::class, 'getCatalogue']);
Route::post('/catalogue', [AdminController::class, 'newCatalogue']);
Route::delete('/deleteCatalogue', [AdminController::class, 'deleteCatalogue']);
Route::post('/newItems', [AdminController::class, 'newItems']);
Route::post('/updateStatus', [AdminController::class, 'updateStatus']);
Route::get('/users', [AdminController::class, 'allUser']);
Route::post('/deleteUser', [AdminController::class, 'deleteUser']);
Route::get('/footer', [AdminController::class, 'footer']);
Route::get('/flashSale', [AdminController::class, 'flashSale']);
Route::put('/flashSale/update', [AdminController::class, 'updateFlashSale']);

Route::post('/footer/edit', [AdminController::class, 'editFooter']);

Route::get('/allOrders', [AdminController::class, 'allOrders']);
Route::get('/orders/{status}', [AdminController::class, 'getByStatus']);
Route::get('/statusCounts', [AdminController::class, 'statusCounts']);
Route::get('/productCount', [AdminController::class, 'productCount']);
Route::get('/getAllProduct', [AdminController::class, 'getAllProduct']);
Route::get('/details/{id}', [AdminController::class, 'getProductDetails']);
Route::delete('/deleteProduct', [AdminController::class, 'deleteProduct']);
Route::delete('/deleteSubCatalogue', [AdminController::class, 'deleteSubCatalogue']);
Route::delete('/deleteCampaign', [AdminController::class, 'deleteCampaign']);
Route::get('/totalIncome', [AdminController::class, 'totalIncome']);
Route::get('/weekly/{type}', [AdminController::class, 'weeklySellData']);
Route::get('/monthly/{type}/{month}', [AdminController::class, 'monthlySellData']);
Route::get('/getCampaign', [AdminController::class, 'getCampaign']);
Route::get('/getCatalogueProducts', [AdminController::class, 'getProductsGroupedByCatalogue']);

/*
php artisan make:model Users
*/