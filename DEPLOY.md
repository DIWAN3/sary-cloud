# نشر SARY CLOUD على Render

## 1. إنشاء الخدمة
1. افتح Render: https://dashboard.render.com/
2. اختر **New → Blueprint**.
3. اربط مستودع GitHub: https://github.com/DIWAN3/sary-cloud
4. اختر الفرع `main` ثم اضغط **Apply**.

ملف `render.yaml` في جذر المستودع يحتوي إعدادات الخدمة وقاعدة PostgreSQL. أثناء البناء يقوم Render بإعادة تجميع أرشيف المصدر من الأجزاء الموجودة في `source/` ثم تثبيت الحزم وتشغيل التطبيق.

## 2. إعداد Discord OAuth
في Discord Developer Portal افتح تطبيق البوت ثم OAuth2 وأضف Redirect URL:
`https://YOUR-RENDER-SERVICE.onrender.com/auth/discord/callback`

في إعدادات خدمة Render عيّن:
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_REDIRECT_URI` بالقيمة نفسها أعلاه
- `DISCORD_BOT_TOKEN`
- `APP_URL` إلى عنوان الخدمة المنشورة، دون شرطة مائلة أخيرة.

يجب أن يكون البوت مضافاً إلى كل سيرفر تريد إدارة قنواته ورتبه. امنحه Manage Channels وManage Roles. لا تمنحه Administrator إلا إذا احتجت ذلك فعلاً.

## 3. قاعدة البيانات والجلسات
ينشئ Blueprint قاعدة PostgreSQL ويربط `DATABASE_URL` تلقائياً. يتم توليد `SESSION_SECRET` تلقائياً. لا تغيّر قيمهما إلى بيانات غير موثوقة.

## 4. المدفوعات (اختياري)
لتمكين PRO عبر Stripe عيّن:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_PRO_MONTHLY` (Price ID لمنتج اشتراك شهري بعملة JOD)
- `STRIPE_SUCCESS_URL`
- `STRIPE_CANCEL_URL`

اضبط Webhook في Stripe على:
`https://YOUR-RENDER-SERVICE.onrender.com/webhooks/stripe`

استقبل الحدث `checkout.session.completed` وأحداث إلغاء/إيقاف الاشتراك التي يدعمها التطبيق.

## 5. اختبار النشر
افتح:
`https://YOUR-RENDER-SERVICE.onrender.com/health`

يجب أن يعيد JSON بحالة الخدمة. جرّب تسجيل الدخول بعد ذلك، ثم تطبيق قالب على سيرفر اختبار أولاً.

## حماية الأسرار
لا ترفع `.env` أو Bot Token أو Discord Client Secret أو Stripe Secret Key إلى GitHub. أدخلها في Render Environment فقط. إذا سبق نشر أي سر عام، ألغِه وولّد قيمة جديدة فوراً.
