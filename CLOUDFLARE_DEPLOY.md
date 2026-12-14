# نشر FUTRON على Cloudflare

يتكون المشروع من واجهة Cloudflare Pages وWorker منفصل للـAPI health check.

## واجهة Pages

1. افتح Cloudflare **Workers & Pages**.
2. اختر **Create application** ثم **Pages** ثم **Connect to Git**.
3. اربط حساب GitHub واختر `momoh-lang/Futron`.
4. اضبط:
   - Production branch: `main`
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
5. اضغط **Save and Deploy**.

أي تحديث جديد على `main` يبدأ نشر Pages تلقائياً إذا ظل تكامل Git مفعلاً.

## متغيرات الواجهة

المشروع يحتوي حالياً على عنوان Supabase ومفتاح publishable عام للمشروع. يمكن تجاوزهما بمتغيرات البناء:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

مفتاح publishable مصمم للاستخدام في المتصفح. لا تضع أبداً `service_role` أو أي secret key في متغير يبدأ بـ`VITE_`.

## Worker

ملفات Worker موجودة في `workers/api`. قبل النشر:
1. راجع `workers/api/wrangler.toml`.
2. غيّر `ALLOWED_ORIGINS` إلى عنوان FUTRON المنشور بالضبط، ولا تستخدم wildcard.
3. من مجلد `workers/api` شغّل Wrangler deploy بعد ربط حساب Cloudflare.

الـWorker الحالي يوفّر `GET /health` فقط، ولا يتصل بقاعدة البيانات ولا يتحقق من JWT حتى الآن.

## إعداد Supabase Auth

من لوحة Supabase، أضف عنوان Pages الفعلي وعنوان التطوير المحلي إلى Authentication URL Configuration. فعّل Google وApple فقط بعد إعداد بيانات OAuth الخاصة بكل مزود وعناوين Redirect URI المطلوبة.

## حالة قاعدة البيانات

ملفات SQL موجودة في `supabase/migrations` لكنها لم تُطبّق على المشروع المستضاف بعد؛ أدوات قاعدة البيانات أعادت خطأ مصادقة. لا تعتبر الجداول أو سياسات RLS مفعّلة قبل نجاح التطبيق والتحقق من الجداول والسياسات.

## الاختبارات

GitHub Actions يشغّل `npm test` ثم `npm run build` عند كل Push إلى `main` أو Pull Request.
