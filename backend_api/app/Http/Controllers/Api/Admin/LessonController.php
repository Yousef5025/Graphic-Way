<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreLessonRequest;
use App\Http\Requests\Admin\UpdateLessonRequest;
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
     * Store a newly created resource in storage.
     */
    public function store(StoreLessonRequest $request, Course $course): JsonResponse
    {
        $lesson = $course->lessons()->create($request->validated());

        return response()->json([
            'status' => 'success',
            'message' => 'Lesson created successfully.',
            'data' => new LessonResource($lesson),
        ], 201);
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

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateLessonRequest $request, Course $course, Lesson $lesson): JsonResponse
    {
        if ($lesson->course_id !== $course->id) {
            abort(404);
        }

        $lesson->update($request->validated());

        return response()->json([
            'status' => 'success',
            'message' => 'Lesson updated successfully.',
            'data' => new LessonResource($lesson),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Course $course, Lesson $lesson): JsonResponse
    {
        if ($lesson->course_id !== $course->id) {
            abort(404);
        }

        $lesson->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Lesson deleted successfully.',
        ]);
    }
}
