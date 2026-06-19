<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\TicketController;
use App\Http\Controllers\Api\TicketReplyController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\AuthController;
use Laravel\Sanctum\PersonalAccessToken;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::apiResource('categories', CategoryController::class);

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/tickets',[TicketController::class,'index']);

});

Route::apiResource('tickets',TicketController::class);

Route::post(
    '/ticket-replies',
    [TicketReplyController::class,'store']
);
Route::get('/agents',[UserController::class,'agents']);

Route::get('/dashboard/stats', [DashboardController::class,'stats']);

Route::apiResource('users', UserController::class);


Route::post('/login',[AuthController::class,'login']);

Route::middleware('auth:sanctum')->post('/logout',[AuthController::class,'logout']);


Route::post('/login',[AuthController::class,'login']);

Route::middleware('auth:sanctum')->get(
    '/test-user',
    function (Request $request) {

        return response()->json([
            'user' => $request->user(),
            'id' => $request->user()?->id,
        ]);

    }
);




Route::get('/debug-token', function (Request $request) {

    $token = $request->bearerToken();

    return [
        'token' => $token,
        'found' => PersonalAccessToken::findToken($token),
    ];
});
Route::middleware('auth:sanctum')->group(function () {

    Route::apiResource(
        'tickets',
        TicketController::class
    );

    Route::post(
        '/logout',
        [AuthController::class,'logout']
    );

});