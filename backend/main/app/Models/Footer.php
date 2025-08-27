<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Footer extends Model
{
    protected $table = 'footer';
    protected $primaryKey = 'footer_id';
    public $timestamps = false;

    protected $fillable = [
        'description',
        'address',
        'mobile',
        'hot_number',
        'facebook_link',
        'tiktok_link',
        'whatsapp_number',
        'insta_link',
        'youtube_link'
    ];
}
