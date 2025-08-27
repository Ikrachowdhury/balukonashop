<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class SubCatalogue extends Model
{
     use HasFactory;
    protected $table = 'subcatalogue';
    protected $primaryKey = 'subCatalogue_id';
    public $incrementing = true;
    public $timestamps = false;
    protected $fillable = [
        'title',
    ];
}
