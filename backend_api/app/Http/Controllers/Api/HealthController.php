<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class HealthController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(): JsonResponse
    {
        try {
            DB::select('SELECT 1');

            return response()->json([
                'status' => 'healthy',
                'api' => 'online',
                'database' => 'connected',
                'connection' => DB::getDefaultConnection(),
            ]);
        } catch (\Throwable $exception) {
            report($exception);

            return response()->json([
                'status' => 'unhealthy',
                'api' => 'online',
                'database' => 'disconnected',
            ], 503);
        }
    }
}
