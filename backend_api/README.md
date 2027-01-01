# Graphic Way API

Laravel 12 REST API for the Graphic Way course platform. Authentication uses Laravel Sanctum bearer tokens.

## Requirements

- PHP 8.2 or newer
- Composer
- SQLite (default) or another Laravel-supported database

## Local setup

```sh
composer install
cp .env.example .env
php artisan key:generate
php -r "file_exists('database/database.sqlite') || touch('database/database.sqlite');"
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

On Windows PowerShell, use `Copy-Item .env.example .env` in place of `cp`. The API is available at `http://127.0.0.1:8000/api`.

The database seeder provides local demo users and courses only; it intentionally does nothing in production. Demo credentials are documented in the root README.

## API overview

| Method | Endpoint | Access |
|---|---|---|
| `GET` | `/api/health` | Public |
| `POST` | `/api/register` | Public |
| `POST` | `/api/login` | Public |
| `GET` | `/api/courses` | Public |
| `GET` | `/api/courses/{course}` | Public |
| `GET` | `/api/courses/{course}/lessons` | Public |
| `POST` | `/api/logout` | Authenticated |
| `GET` | `/api/me/courses` | Authenticated |
| `POST` | `/api/courses/{course}/enroll` | Authenticated |
| `PATCH` | `/api/courses/{course}/progress` | Authenticated |
| `*` | `/api/admin/*` | Admin |

After login or registration, pass the returned token as `Authorization: Bearer <token>`.

## Tests and formatting

```sh
php artisan test
./vendor/bin/pint --test
```
