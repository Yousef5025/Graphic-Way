# Graphic Way

منصة تعليمية لتعلّم التصميم، مبنية بواجهة React وواجهة خلفية Laravel API. تدعم استعراض الدورات والدروس، إنشاء الحساب وتسجيل الدخول، التسجيل في الدورات ومتابعة التقدم، بالإضافة إلى لوحة إدارة للمستخدمين والدورات والدروس.

## التقنيات

- **Frontend:** React 19، Vite، React Router، Axios، Bootstrap
- **Backend:** Laravel 12، PHP 8.2+، Laravel Sanctum
- **Database:** SQLite افتراضيًا، مع إمكانية إعداد قاعدة بيانات أخرى عبر Laravel

## المتطلبات

- PHP 8.2 أو أحدث، مع Composer
- Node.js وnpm
- SQLite لتشغيل قاعدة البيانات الافتراضية

## التشغيل المحلي

شغّل الواجهة الخلفية والواجهة الأمامية في نافذتي طرفية منفصلتين.

### 1. إعداد وتشغيل الـ API

```bash
cd backend_api
composer install
```

أنشئ ملف البيئة المحلي من المثال:

```bash
cp .env.example .env
```

في PowerShell على Windows استخدم:

```powershell
Copy-Item .env.example .env
```

أنشئ ملف SQLite إن لم يكن موجودًا، ثم جهّز التطبيق وقاعدة البيانات:

```bash
php -r "file_exists('database/database.sqlite') || touch('database/database.sqlite');"
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

يعمل الـ API افتراضيًا على `http://127.0.0.1:8000/api`.

### 2. إعداد وتشغيل الواجهة الأمامية

في نافذة طرفية ثانية:

```bash
cd frontend
npm install
```

أنشئ ملف `frontend/.env` وأضف عنوان الـ API:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

ثم شغّل Vite:

```bash
npm run dev
```

افتح عنوان التطوير الذي يعرضه Vite في الطرفية، وغالبًا يكون `http://localhost:5173`.

> ملف `.env` خاص بإعداد جهازك، وهو مستبعد من Git. عند النشر، اضبط `VITE_API_URL` من إعدادات منصة الاستضافة ليشير إلى عنوان الـ API المنشور.

## حسابات تجريبية

تُنشأ الحسابات والدورات التجريبية عند تشغيل `php artisan migrate --seed`:

| الدور | البريد الإلكتروني | كلمة المرور |
|---|---|---|
| مدير | `demo.admin@graphicway.test` | `Password123!` |
| متعلّم | `demo.student@graphicway.test` | `Password123!` |

هذه الحسابات للاستخدام المحلي والتجربة فقط؛ لا تستخدمها في بيئة منشورة.

## أوامر مفيدة

من مجلد `frontend`:

```bash
npm run lint
npm run build
```

من مجلد `backend_api`:

```bash
php artisan test
```

## واجهات API الرئيسية

- `GET /api/health` — فحص حالة الخدمة
- `POST /api/register` و`POST /api/login` — إنشاء حساب وتسجيل الدخول
- `GET /api/courses` — استعراض الدورات
- `GET /api/courses/{course}/lessons` — استعراض دروس دورة
- `GET /api/me/courses` — دورات المتعلّم المسجّل
- مسارات الإدارة تحت `/api/admin` وتتطلب حساب مدير

## بنية المشروع

```text
backend_api/   Laravel API والخدمات وقاعدة البيانات
frontend/      واجهة React وVite
```
