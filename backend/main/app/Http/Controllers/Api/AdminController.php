<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Catalogue;
use App\Models\Item;
use App\Models\ItemImage;
use App\Models\ItemVideo;
use App\Models\Order;
use App\Models\Users;
use App\Models\Footer;
use App\Models\Banner;
use App\Models\Campaign;
use Illuminate\Support\Carbon;
use App\Models\SubCatalogue;
use App\Models\FlashSale;
use Illuminate\Support\Facades\Log;

class AdminController extends Controller
{
    public function newCatalogue(Request $request)
    {
        $validatedData = $request->validate([
            'title' => 'required|string|max:255',
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        try {
            $image = $request->file('image');
            $imageName = time() . '_' . $image->getClientOriginalName();
            $path = $image->storeAs('public/uploads', $imageName);
            $catalogue = Catalogue::create([
                'title' => $validatedData['title'],
                'image_path' => 'storage/uploads/' . $imageName,
            ]);

            return response()->json([
                'success' => true,
                'data' => $catalogue,
                'message' => 'Catalogue created successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Server Error: ' . $e->getMessage()
            ], 500);
        }
    }

    public function newItems(Request $request)
    {
        $validatedData = $request->validate([
            'catalogue' => 'required|string',
            'subCatalogue' => 'required|string',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'size' => 'required|string',
            'price' => 'required|numeric',
            'color' => 'required|string',
            'material' => 'required|string',
            'discount' => 'nullable|numeric',
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
            'videos.*' => 'file|mimes:mp4,mov,avi|max:512000',
        ]);

        try {
            $item = Item::create([
                'catalogue' => $validatedData['catalogue'],
                'subCatalogue' => $validatedData['subCatalogue'],
                'title' => $validatedData['title'],
                'description' => $validatedData['description'],
                'size' => $validatedData['size'],
                'price' => $validatedData['price'],
                'color' => $validatedData['color'],
                'material' => $validatedData['material'],
                'discount' => $validatedData['discount'] ?? 0,
            ]);
            if ($request->hasFile('images')) {
                foreach ($request->file('images') as $image) {
                    $imageName = time() . '_' . $image->getClientOriginalName();
                    $image->storeAs('public/uploads/images', $imageName);

                    ItemImage::create([
                        'item_id' => $item->item_id,
                        'img_path' => 'storage/uploads/' . $imageName,
                    ]);
                }
            }
            if ($request->hasFile('videos')) {
                foreach ($request->file('videos') as $video) {
                    $videoName = time() . '_' . $video->getClientOriginalName();
                    $video->storeAs('public/uploads/videos', $videoName);

                    ItemVideo::create([
                        'item_id' => $item->item_id,
                        'video_path' => 'storage/uploads/' . $videoName,
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'data' => $item,
                'message' => 'Item created successfully',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Server error: ' . $e->getMessage(),
            ], 500);
        }
    }

    // fetch all orders
    public function allOrders()
    {
        $orders = Order::all();
        return response()->json($orders);
    }

    // fetch data based on status
    public function getByStatus($status)
    {
        $orders = Order::where('status', $status)->get();
        if ($orders->isEmpty()) {
            return response()->json(['message' => 'No orders found for status: ' . $status], 200);
        }
        return response()->json($orders);
    }

    //count all types of status
    public function statusCounts()
    {
        $statuses = [
            'pending',
            'processing',
            'pickup',
            'delivered',
            'reject',
            'partial',
            'hold',
        ];
        $selectPieces = collect($statuses)->map(function ($s) {
            return "SUM(CASE WHEN status = '$s' THEN 1 ELSE 0 END) AS $s";
        })->implode(', ');

        $counts = Order::selectRaw("$selectPieces, COUNT(*) AS total")->first();

        return response()->json([$counts]);
    }

    // update status value
    public function updateStatus(Request $request)
    {
         Log::info('Update Status Request:', $request->all());
        $request->validate([
            'order_id' => 'required|integer|exists:orders,order_id',
            'status' => 'required|string'
        ]);

        $order = Order::where('order_id', $request->order_id)->first();
        $order->status = $request->status;
        $order->save();

        return response()->json([
            'message' => 'Order status updated successfully.',
            'order_id' => $order->order_id,
            'new_status' => $order->status,
        ]);
    }

    // fetch user list
        public function allUser()
    {
        $userList = Users::all();
        return response()->json($userList);
    }

    //delete user
    public function deleteUser(Request $request)
{
    $request->validate([
        'user_id' => 'required|integer'
    ]);


    $user = Users::find($request->user_id);

    if (!$user) {
        return response()->json([
            'message' => 'User not found.',
        ], 404);
    }

    $user->delete();

    return response()->json([
        'message' => 'User deleted successfully.',
        'user_id' => $request->user_id
    ]);
}

  // fetch flash Sale
    public function flashSale()
{
    $data = FlashSale::all(); // returns a collection (array)
    if ($data->isEmpty()) {
        return response()->json([]);
    }
    return response()->json($data);
}

    // update flash sale
    public function updateFlashSale(Request $request)
{
    $validated = $request->validate([
        'id' => 'required|exists:flash_sale,id',
        'days' => 'required|integer|min:0',
        'hour' => 'required|integer|min:0|max:23',
    ]);

    $flashSale = FlashSale::find($request->id);
    $flashSale->days = $request->days;
    $flashSale->hour = $request->hour;
    $flashSale->save();

    return response()->json(['message' => 'Flash Sale updated successfully']);
}
  // fetch footer data
        public function footer()
    {
        $data = Footer::first();
        return response()->json($data ?? ['message' => 'No footer data found']);
    }

    //  Edit Footer Info
    public function editFooter(Request $request)
    {
        $request->validate([
            'footer_id' => 'required|integer',
            'description' => 'nullable|string',
            'address' => 'nullable|string',
            'mobile' => 'nullable|string',
            'hot_number' => 'nullable|string',
            'facebook_link' => 'nullable|url',
            'tiktok_link' => 'nullable|url',
            'whatsapp_number' => 'nullable|string',
            'insta_link' => 'nullable|url',
            'youtube_link' => 'nullable|url',
        ]);

        $footer = Footer::find($request->footer_id);

        $footer->update($request->only([
            'description',
            'address',
            'mobile',
            'hot_number',
            'facebook_link',
            'tiktok_link',
            'whatsapp_number',
            'insta_link',
            'youtube_link',
        ]));

        return response()->json([
            'message' => 'Footer updated successfully.',
            'data' => $footer
        ]);
    }

     // delete banner
 public function removeBanner($id)
    {
        $banner = Banner::find($id);

        if (!$banner) {
            return response()->json(['message' => 'Banner not found'], 404);
        }

        // Delete image file from storage if needed
        if ($banner->image_path && file_exists(public_path($banner->image_path))) {
            unlink(public_path($banner->image_path));
        }

        $banner->delete();

        return response()->json(['message' => 'Banner deleted successfully']);
    }

    // Count total product
     public function productCount()
    {
        $count = Item::count();
        return response()->json([
            'count' => $count
        ]);
    }

    // total income where status is delivered
    public function totalIncome()
    {
        $total = Order::where('status', 'delivered')->sum('price');

        return response()->json([
            'status' => 'delivered',
            'total_price' => $total
        ]);
    }

// public function weeklySellData($type)
// {
//     if ($type !== 'sell') {
//         return response()->json([
//             'error' => 'Invalid type'
//         ], 400);
//     }
//     $today = Carbon::today();
//     $startOfWeek = $today->copy()->startOfWeek(Carbon::SATURDAY);
//     $endOfWeek = $startOfWeek->copy()->addDays(6);

//     $totals = [];

//     for ($date = $startOfWeek->copy(); $date->lte($endOfWeek); $date->addDay()) {
//         $total = Order::whereDate('date', $date)
//             ->where('status', 'delivered')
//             ->sum('price');

//         $totals[] = [
//             'date' => $date->toDateString(),
//             'total_price' => $total
//         ];
//     }

//     return response()->json([
//         'type' => $type,
//         'week_range' => [
//             'from' => $startOfWeek->toDateString(),
//             'to' => $endOfWeek->toDateString()
//         ],
//         'daily_totals' => $totals
//     ]);
// }


public function weeklySellData($type)
{
    if (!in_array($type, ['sell', 'order'])) {
        return response()->json([
            'error' => 'Invalid type'
        ], 400);
    }

    $today = Carbon::today();
    $startOfWeek = $today->copy()->startOfWeek(Carbon::SATURDAY);
    $endOfWeek = $startOfWeek->copy()->addDays(6);

    $totals = [];

    for ($date = $startOfWeek->copy(); $date->lte($endOfWeek); $date->addDay()) {
        if ($type === 'sell') {
            $value = Order::whereDate('date', $date)
                ->where('status', 'delivered')
                ->sum('price');
        } elseif ($type === 'order') {
            $value = Order::whereDate('date', $date)
                ->count(); // Count total rows for that date
        }

        $totals[] = [
            'date' => $date->toDateString(),
            'total_price' => $value
        ];
    }

    return response()->json([
        'type' => $type,
        'week_range' => [
            'from' => $startOfWeek->toDateString(),
            'to' => $endOfWeek->toDateString()
        ],
        'daily_totals' => $totals
    ]);
}

public function monthlySellData($type, $month)
{
    if (!in_array($type, ['sell', 'order'])) {
        return response()->json([
            'error' => 'Invalid type'
        ], 400);
    }

    // Try to parse month name (like "March", "July")
    try {
        $startOfMonth = Carbon::parse('first day of ' . $month);
        $endOfMonth = Carbon::parse('last day of ' . $month);
    } catch (\Exception $e) {
        return response()->json([
            'error' => 'Invalid month format'
        ], 400);
    }

    $totals = [];

    for ($date = $startOfMonth->copy(); $date->lte($endOfMonth); $date->addDay()) {
        if ($type === 'sell') {
            $value = Order::whereDate('date', $date)
                ->where('status', 'delivered')
                ->sum('price');
        } elseif ($type === 'order') {
            $value = Order::whereDate('date', $date)
                ->count();
        }

        $totals[] = [
            'date' => $date->toDateString(),
            'total_price' => $value
        ];
    }

    return response()->json([
        'type' => $type,
        'month' => $startOfMonth->format('F Y'),
        'daily_totals' => $totals
    ]);
}

    // delete catalogue
    public function deleteCatalogue(Request $request)
{
    $request->validate([
        'catalogue_id' => 'required|integer'
    ]);

    $catalogue = Catalogue::find($request->catalogue_id);

    if (!$catalogue) {
        return response()->json([
            'message' => 'Catalogue not found.',
        ], 404);
    }

    $catalogue->delete();

    return response()->json([
        'message' => 'Catalogue deleted successfully.',
        'catalogue_id' => $request->catalogue_id
    ]);
}

  // fetch product data
    //     public function getAllProduct()
    // {
    //     $data = Item::all();
    //     if ($data->isEmpty()) {
    //     return response()->json(['message' => 'No data found'], 404);
    // }
    // return response()->json($data);
    // }
    public function getAllProduct()
{
    $items = Item::with(['ItemImage', 'ItemVideo'])->get();

    if ($items->isEmpty()) {
        return response()->json(['message' => 'No data found'], 404);
    }

    // Format the response
    $formattedItems = $items->map(function ($item) {
        return [
            'item_id' => $item->item_id,
            'catalogue' => $item->catalogue,
            'subCatalogue' => $item->subCatalogue,
            'title' => $item->title,
            'description' => $item->description,
            'size' => $item->size,
            'price' => $item->price,
            'color' => $item->color,
            'material' => $item->material,
            'discount' => $item->discount,
            'quantity' => $item->quantity,
            'status' => $item->status,
            /*
            'img_path' => $item->ItemImage->pluck('img_path')->map(function ($path) {
                return basename($path); // Extract filename only
            })->toArray(),
            'video_path' => $item->ItemVideo->pluck('video_path')->map(function ($path) {
                return basename($path); // Extract filename only
            })->toArray(),
            */
            'img_path' => $item->ItemImage->pluck('img_path')->toArray(),
            'video_path' => $item->ItemVideo->pluck('video_path')->toArray(),
          
        ];
    });

    return response()->json($formattedItems);
}

  // fetch sub Catalogue list
      public function getSubCatalogueList()
{
    $data = SubCatalogue::all();
    if ($data->isEmpty()) {
        return response()->json(['message' => 'No data found'], 404);
    }
    return response()->json($data);
}

 // delete product
public function deleteProduct(Request $request)
{
    $request->validate([
        'item_id' => 'required|integer'
    ]);

    $item = Item::find($request->item_id);

    if (!$item) {
        return response()->json([
            'message' => 'Product not found.',
        ], 404);
    }

    $item->delete();

    return response()->json([
        'message' => 'Product deleted successfully.',
        'item_id' => $request->item_id
    ]);
}

//delete SubCatalogue
public function deleteSubCatalogue(Request $request)
{
    $request->validate([
        'subCatalogue_id' => 'required|integer'
    ]);

    $item = SubCatalogue::find($request->subCatalogue_id);

    if (!$item) {
        return response()->json([
            'message' => 'Sub Catalogue not found.',
        ], 404);
    }

    $item->delete();

    return response()->json([
        'message' => 'Sub Catalogue deleted successfully.',
        'subCatalogue_id' => $request->subCatalogue_id
    ]);
}

//delete Campaign
public function deleteCampaign(Request $request)
{
    $request->validate([
        'campaign_id' => 'required|integer'
    ]);

    $item = Campaign::find($request->campaign_id);

    if (!$item) {
        return response()->json([
            'message' => 'Campaign not found.',
        ], 404);
    }

    $item->delete();

    return response()->json([
        'message' => 'Campaign deleted successfully.',
        'campaign_id' => $request->campaign_id
    ]);
}

  // fetch Campaign
      public function getCampaign()
{
    $data = Campaign::all();
    if ($data->isEmpty()) {
        return response()->json(['message' => 'No data found'], 404);
    }
    return response()->json($data);
}


    public function getProductDetails($id)
{
    try {
        // Find the product with its related images and videos
        $product = Item::with(['ItemImage', 'ItemVideo'])
                      ->findOrFail($id);
        
        // Format the response
        $response = [
            'item_id' => $product->item_id,
            'catalogue' => $product->catalogue,
            'subCatalogue' => $product->subCatalogue,
            'title' => $product->title,
            'description' => $product->description,
            'size' => $product->size,
            'price' => $product->price,
            'color' => $product->color,
            'material' => $product->material,
            'discount' => $product->discount,
            'quantity' => $product->quantity,
            'status' => $product->status,
            'img_path' => $product->ItemImage->pluck('img_path')->toArray(),
            'video_path' => $product->ItemVideo->pluck('video_path')->toArray()
        ];
        
        return response()->json($response);
        
    } catch (\Exception $e) {
        return response()->json([
            'error' => 'Product not found',
            'message' => $e->getMessage()
        ], 404);
    }
}

// get catelogue wise products list
public function getProductsGroupedByCatalogue()
{
    try {
        // Get all products with their images and videos
        $products = Item::with(['ItemImage', 'ItemVideo'])
                      ->get()
                      ->map(function ($product) {
                          return [
                              'item_id' => $product->item_id,
                              'catalogue' => $product->catalogue,
                              'subCatalogue' => $product->subCatalogue,
                              'title' => $product->title,
                              'description' => $product->description,
                              'size' => $product->size,
                              'price' => $product->price,
                              'color' => $product->color,
                              'material' => $product->material,
                              'discount' => $product->discount,
                              'quantity' => $product->quantity,
                              'status' => $product->status,
                              'img_path' => $product->ItemImage->pluck('img_path')->toArray(),
                              'video_path' => $product->ItemVideo->pluck('video_path')->toArray()
                          ];
                      });

        // Group products by catalogue
        $groupedProducts = $products->groupBy('catalogue');

        return response()->json($groupedProducts);

    } catch (\Exception $e) {
        return response()->json([
            'error' => 'Server error',
            'message' => $e->getMessage()
        ], 500);
    }
}
}