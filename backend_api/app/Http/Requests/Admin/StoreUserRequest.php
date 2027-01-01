<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'role' => ['sometimes', Rule::in(['user', 'admin'])],
            'avatar' => ['nullable', 'string', 'max:2048'],
            'bio' => ['nullable', 'string'],
            'phone' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:255'],
            'day' => ['nullable', 'string', 'max:2'],
            'month' => ['nullable', 'string', 'max:2'],
            'year' => ['nullable', 'string', 'max:4'],
            'courses' => ['sometimes', 'array'],
            'courses.*' => ['integer', 'exists:courses,id'],
        ];
    }
}
