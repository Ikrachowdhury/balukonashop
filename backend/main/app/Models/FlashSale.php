<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FlashSale extends Model
{
    protected $table = 'flash_sale';
    protected $primaryKey = 'id';
    public $timestamps = false;

    protected $fillable = [
        'days',
        'hour',
         'percentage',
        'offer_start_at',
    ];
}
