<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AnimalReportController;
use App\Http\Controllers\Api\AuthController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Auth
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

// Reports
Route::get('/reports', [AnimalReportController::class, 'index']);
Route::post('/reports', [AnimalReportController::class, 'store'])->middleware('auth:sanctum');
Route::get('/reports/{id}', [AnimalReportController::class, 'show']);
Route::put('/reports/{id}', [AnimalReportController::class, 'update'])->middleware('auth:sanctum');
Route::delete('/reports/{id}', [AnimalReportController::class, 'destroy'])->middleware('auth:sanctum');

Route::get('/ping', fn() => response()->json(['pong' => true]));