<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $table = 'orders';
    protected $primaryKey = 'order_id';
    public $timestamps = false;

    protected $fillable = [
        'same_order_id',
        'product_id',
        'customer_name',
        'phone',
        'address',
        'district',
        'upazilla',
        'date',
        'product_title',
        'quantity',
        'price',
        'status',
    ];
}
