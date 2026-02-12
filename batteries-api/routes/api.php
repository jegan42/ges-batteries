<?php

use App\Http\Controllers\BatteryController;
use Illuminate\Support\Facades\Route;
use App\Http\Middleware\ApiKeyMiddleware;

Route::middleware([ApiKeyMiddleware::class])->group(function () {
    Route::get('/secure-ping', function () {
        return response()->json(['status' => 'secured']);
    });

    Route::get('/batteries', [BatteryController::class, 'index']);
    Route::post('/batteries', [BatteryController::class, 'store']);

    Route::get('/batteries/{id}', [BatteryController::class, 'show']);
    Route::put('/batteries/{id}', [BatteryController::class, 'update']);
    Route::delete('/batteries/{id}', [BatteryController::class, 'destroy']);

    Route::post('/batteries/{id}/measurements', [BatteryController::class, 'addMeasurement']);
    Route::get('/batteries/{id}/measurements', [BatteryController::class, 'getMeasurements']);

    Route::get('/batteries/{id}/analytics', [BatteryController::class, 'analytics']);
});
