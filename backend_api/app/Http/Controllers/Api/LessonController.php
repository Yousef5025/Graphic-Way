<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\LessonResource;
use App\Models\Course;
use App\Models\Lesson;
use Illuminate\Http\JsonResponse;

class LessonController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Course $course): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'data' => LessonResource::collection($course->lessons()->latest()->get()),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Course $course, Lesson $lesson): JsonResponse
    {
        if ($lesson->course_id !== $course->id) {
            abort(404);
        }

        return response()->json([
            'status' => 'success',
            'data' => new LessonResource($lesson),
        ]);
    }
}
