<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Catalogue extends Model
{
    use HasFactory;
    protected $table = 'catalogue';
    protected $primaryKey = 'catalogue_id';
    public $incrementing = true;
    public $timestamps = false;
    protected $fillable = [
        'title',
        'image_path',
        'total_products'
    ];
}
