<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ItemImage extends Model
{
    use HasFactory;

    protected $table = 'itemimage';
    protected $primaryKey = 'img_id';
    public $timestamps = false;

    protected $fillable = [
        'item_id',
        'img_path',
    ];

    // Relationship
    public function item()
    {
        return $this->belongsTo(Item::class, 'item_id', 'item_id');
    }
}
