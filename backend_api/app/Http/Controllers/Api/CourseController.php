<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CourseResource;
use App\Models\Course;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $courses = Course::with('lessons')->latest()->paginate(12);

        return CourseResource::collection($courses)->additional([
            'status' => 'success',
        ])->response();
    }

    /**
     * Display the specified resource.
     */
    public function show(Course $course): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'data' => new CourseResource($course->load('lessons')),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function enrolled(Request $request): JsonResponse
    {
        $courses = $request->user()->courses()->with('lessons')->get();

        return response()->json([
            'status' => 'success',
            'data' => CourseResource::collection($courses),
        ]);
    }

    public function progress(Request $request, Course $course): JsonResponse
    {
        $data = $request->validate([
            'progress' => ['required', 'integer', 'min:0', 'max:100'],
        ]);

        $attached = $request->user()->courses()->wherePivot('course_id', $course->id)->exists();
        if (! $attached) {
            return response()->json([
                'status' => 'error',
                'message' => 'You are not enrolled in this course.',
            ], 404);
        }

        $request->user()->courses()->updateExistingPivot($course->id, [
            'progress' => $data['progress'],
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Progress updated.',
        ]);
    }

    public function enroll(Request $request, Course $course): JsonResponse
    {
        $request->user()->courses()->syncWithoutDetaching([
            $course->id => ['progress' => 0],
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Course enrollment successful.',
        ], 201);
    }
}
