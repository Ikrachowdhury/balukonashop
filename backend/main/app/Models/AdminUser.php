<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Passport\HasApiTokens;
use Illuminate\Notifications\Notifiable;
use Illuminate\Auth\Passwords\CanResetPassword;

class AdminUser extends Authenticatable
{
    use HasApiTokens,Notifiable, CanResetPassword;

    protected $table = 'admin_user';

    protected $fillable = [
        'email',
        'password',
    ];

    public $timestamps = false;

    protected $hidden = [
        'password',
    ];

     public function getEmailForPasswordReset()
    {
        return $this->email;
    }
}
