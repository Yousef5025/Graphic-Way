<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed repeatable demo records for local testing.
     */
    public function run(): void
    {
        if (app()->environment('production')) {
            return;
        }

        $admin = User::updateOrCreate(
            ['email' => 'demo.admin@graphicway.test'],
            [
                'name' => 'GraphicWay Demo Admin',
                'password' => 'Password123!',
                'role' => 'admin',
            ],
        );

        $student = User::updateOrCreate(
            ['email' => 'demo.student@graphicway.test'],
            [
                'name' => 'GraphicWay Demo Student',
                'password' => 'Password123!',
                'role' => 'user',
            ],
        );

        $courses = [
            [
                'title' => 'Adobe Photoshop Fundamentals',
                'description' => 'Learn essential Photoshop tools, layers, selections, and photo editing through practical projects.',
                'price' => 1200,
                'time' => '08:00:00',
                'lessons' => [
                    ['title' => 'Getting Started with Photoshop', 'description' => 'Explore the workspace and create your first document.', 'time' => '00:25:00'],
                    ['title' => 'Layers and Selections', 'description' => 'Work confidently with layers, masks, and selection tools.', 'time' => '00:40:00'],
                    ['title' => 'Photo Retouching Project', 'description' => 'Apply non-destructive retouching techniques to a photo.', 'time' => '00:35:00'],
                ],
            ],
            [
                'title' => 'Illustrator for Beginners',
                'description' => 'Create vector artwork, logos, and icons using the core tools in Adobe Illustrator.',
                'price' => 1500,
                'time' => '10:00:00',
                'lessons' => [
                    ['title' => 'Understanding Vector Graphics', 'description' => 'Learn the difference between vector and raster artwork.', 'time' => '00:30:00'],
                    ['title' => 'Pen Tool and Shapes', 'description' => 'Build clean illustrations from paths and basic shapes.', 'time' => '00:45:00'],
                    ['title' => 'Designing a Simple Logo', 'description' => 'Combine typography and shapes into a polished logo.', 'time' => '00:40:00'],
                ],
            ],
            [
                'title' => 'Premiere Pro Video Editing',
                'description' => 'Edit a short video with cuts, transitions, titles, audio, and a final export.',
                'price' => 1800,
                'time' => '12:00:00',
                'lessons' => [
                    ['title' => 'Project Setup and Timeline', 'description' => 'Import media and organize a video editing project.', 'time' => '00:30:00'],
                    ['title' => 'Editing and Transitions', 'description' => 'Create a clear story with cuts and simple transitions.', 'time' => '00:45:00'],
                    ['title' => 'Audio and Export', 'description' => 'Balance audio and export a video for web playback.', 'time' => '00:35:00'],
                ],
            ],
        ];

        foreach ($courses as $courseData) {
            $lessons = $courseData['lessons'];
            unset($courseData['lessons']);

            $course = Course::updateOrCreate(
                ['title' => $courseData['title']],
                $courseData,
            );

            foreach ($lessons as $index => $lessonData) {
                $course->lessons()->updateOrCreate(
                    ['title' => $lessonData['title']],
                    [
                        ...$lessonData,
                        'description' => $lessonData['description'],
                        'video_url' => 'https://www.w3schools.com/html/mov_bbb.mp4',
                        'time' => $lessonData['time'],
                    ],
                );
            }

            $student->courses()->syncWithoutDetaching([
                $course->id => ['progress' => 0],
            ]);
        }
    }
}
