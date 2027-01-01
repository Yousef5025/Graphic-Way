<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreUserRequest;
use App\Http\Requests\Admin\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $users = User::with('courses')->where('role', '!=', 'admin')->latest()->paginate(15);

        return response()->json([
            'status' => 'success',
            'data' => UserResource::collection($users),
            'meta' => [
                'current_page' => $users->currentPage(),
                'last_page' => $users->lastPage(),
                'per_page' => $users->perPage(),
                'total' => $users->total(),
            ],
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreUserRequest $request): JsonResponse
    {
        $data = $request->validated();
        $courses = $data['courses'] ?? [];
        unset($data['courses']);

        $data['role'] = $data['role'] ?? 'user';
        $user = User::create($data);

        if ($courses) {
            $user->courses()->attach($courses);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'User created successfully.',
            'data' => new UserResource($user->load('courses')),
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'data' => new UserResource($user->load('courses')),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, User $user): JsonResponse
    {
        $data = $request->validated();
        $courses = $data['courses'] ?? null;
        unset($data['courses']);

        if (empty($data['password'])) {
            unset($data['password']);
        }

        if ($request->user()->id === $user->id && isset($data['role']) && $data['role'] !== 'admin') {
            return response()->json([
                'status' => 'error',
                'message' => 'You cannot remove your own admin role.',
            ], 422);
        }

        $user->update($data);

        if ($courses !== null) {
            $user->courses()->sync($courses);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'User updated successfully.',
            'data' => new UserResource($user->load('courses')),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($request->user()->id === $user->id) {
            return response()->json([
                'status' => 'error',
                'message' => 'You cannot delete your own account from this endpoint.',
            ], 422);
        }

        if ($user->isAdmin()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Admin accounts cannot be deleted through this endpoint.',
            ], 422);
        }

        $user->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'User deleted successfully.',
        ]);
    }
}
