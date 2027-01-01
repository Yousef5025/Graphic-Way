<?php

namespace Tests\Feature;

use App\Models\Course;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ApiFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_endpoint_reports_api_and_database_status(): void
    {
        $this->getJson('/api/health')
            ->assertOk()
            ->assertJsonPath('status', 'healthy')
            ->assertJsonPath('database', 'connected');
    }

    public function test_user_can_register_and_receive_an_api_token(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Test Student',
            'email' => 'student@example.test',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ])
            ->assertCreated()
            ->assertJsonPath('data.user.email', 'student@example.test')
            ->assertJsonStructure(['data' => ['token']]);
    }

    public function test_user_can_login_with_valid_credentials(): void
    {
        $user = User::factory()->create([
            'email' => 'student@example.test',
            'password' => 'Password123!',
        ]);

        $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'Password123!',
        ])
            ->assertOk()
            ->assertJsonPath('data.user.id', $user->id)
            ->assertJsonStructure(['data' => ['token']]);
    }

    public function test_courses_can_be_listed_without_authentication(): void
    {
        Course::create(['title' => 'Photoshop Basics', 'price' => 100]);

        $this->getJson('/api/courses')
            ->assertOk()
            ->assertJsonFragment(['title' => 'Photoshop Basics']);
    }

    public function test_guest_cannot_create_an_admin_course(): void
    {
        $this->postJson('/api/admin/courses', [
            'title' => 'Private Course',
            'price' => 100,
        ])->assertUnauthorized();
    }

    public function test_admin_can_update_course_fields_and_image_with_method_spoofing(): void
    {
        Storage::fake('public');
        $admin = User::factory()->create(['role' => 'admin']);
        $course = Course::create(['title' => 'Old title', 'price' => 100]);

        $this->actingAs($admin, 'sanctum')
            ->post("/api/admin/courses/{$course->id}", [
                '_method' => 'PUT',
                'title' => 'Updated title',
                'price' => 250,
                'image' => UploadedFile::fake()->createWithContent(
                    'course.png',
                    base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j8ioAAAAASUVORK5CYII=', true),
                ),
            ])
            ->assertOk()
            ->assertJsonPath('data.title', 'Updated title');

        $course->refresh();
        $this->assertSame('Updated title', $course->title);
        $this->assertSame('250.00', $course->price);
        $this->assertTrue(Storage::disk('public')->exists($course->image));
    }
}
