<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ItemVideo extends Model
{
    use HasFactory;

    protected $table = 'item_video';
    protected $primaryKey = 'video_id';
    public $timestamps = false;

    protected $fillable = [
        'item_id',
        'video_path',
    ];

    // Relationship
    public function item()
    {
        return $this->belongsTo(Item::class, 'item_id', 'item_id');
    }
}
