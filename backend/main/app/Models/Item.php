<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Item extends Model
{
    use HasFactory;

    protected $table = 'item';
    protected $primaryKey = 'item_id';
    public $timestamps = false;

    protected $fillable = [
        'catalogue',
        'subCatalogue',
        'title',
        'description',
        'extraDescription',
        'size',
        'price',
        'color',
        'material',
        'discount',
        'quantity',
        'flashPrice',
        'status',
        'flashOffer'
    ];

    // Relationships
public function ItemImage() {
    return $this->hasMany(ItemImage::class, 'item_id', 'item_id');
}

public function ItemVideo() {
    return $this->hasMany(ItemVideo::class, 'item_id', 'item_id');
}
}