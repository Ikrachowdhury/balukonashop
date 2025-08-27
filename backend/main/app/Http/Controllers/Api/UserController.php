<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Catalogue;

class UserController extends Controller
{
    public function bannerList()
    {
        $banner = Banner::all();
        return response()->json($banner);
    }

       // fetch Catalogue list
        public function getCatalogue()
    {
        $data = Catalogue::all();
        return response()->json($data);
    }
}


