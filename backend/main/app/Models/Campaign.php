<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Campaign extends Model
{
    use HasFactory;
    protected $table = 'campaign';
    protected $primaryKey = 'campaign_id';
    public $incrementing = true;
    public $timestamps = false;
    protected $fillable = [
        'title',
        'time',
        'logo',
    ];
}
