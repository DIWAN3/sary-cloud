# نشر SARY CLOUD على Netlify

هذا الإعداد يجعل **الموقع والواجهة على Netlify**، مع إبقاء خدمة Discord API والبوت المتصل على خادم Node دائم وقاعدة PostgreSQL. هذا الفصل مقصود: Netlify يستضيف الملفات والـproxy، بينما يحتاج Discord Gateway إلى عملية بوت مستمرة لا تتوقف عند انتهاء طلب ويب.

## 1. نشر الواجهة على Netlify

1. افتح https://app.netlify.com/
2. اختر **Add new project → Import an existing project**.
3. اربط GitHub واختر المستودع `DIWAN3/sary-cloud` والفرع `main`.
4. سيقرأ Netlify ملف `netlify.toml` تلقائياً:
   - Publish directory: `netlify-site`
   - Functions directory: `netlify/functions`
   - Build command: `echo 'SARY CLOUD static site ready'`
5. ابدأ النشر. سيظهر لك عنوان مثل `https://YOUR-SITE.netlify.app`.

## 2. نشر خدمة API والبوت

1. افتح Render واختر **New → Blueprint**.
2. اربط المستودع نفسه: https://github.com/DIWAN3/sary-cloud
3. اختر الفرع `main` وطبّق Blueprint الموجود في `render.yaml`.
4. انتظر حتى تنشأ خدمة Node.js وقاعدة PostgreSQL وتصبح خدمة API جاهزة.
5. احتفظ بعنوان خدمة Render، مثل `https://YOUR-SARY-CLOUD.onrender.com`.

> لا تشغّل نسخة ثانية من Discord bot بنفس Bot Token. خدمة Render هي التي تشغّل عملية Discord Gateway الدائمة.

## 3. ربط Netlify بخدمة API

في Netlify افتح **Site configuration → Environment variables** وأضف:

- الاسم: `SARY_API_ORIGIN`
- القيمة: عنوان خدمة Render الأساسي فقط، مثال `https://YOUR-SARY-CLOUD.onrender.com`، من دون مسار أو شرطة أخيرة.

احفظ الإعداد ثم أعد نشر الموقع. لا تضع Bot Token أو Discord Client Secret في Netlify؛ تبقى أسرار البوت وOAuth على خدمة Render فقط.

## 4. إعداد Discord OAuth

بعد حصولك على عنوان Netlify النهائي، اجعل القيم التالية في Render:

- `APP_URL` = عنوان Netlify، مثال `https://YOUR-SITE.netlify.app`
- `DISCORD_REDIRECT_URI` = `https://YOUR-SITE.netlify.app/auth/discord/callback`

ثم افتح Discord Developer Portal → تطبيق SARY Public → OAuth2 وأضف عنوان Redirect URI نفسه حرفياً.

تحقق أن Render يحتوي أيضاً على:
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_BOT_TOKEN`
- `DATABASE_URL` (ينشئه Blueprint ويربطه بقاعدة PostgreSQL)
- `SESSION_SECRET` عشوائي بطول 32 حرفاً على الأقل
- `PGSSL` حسب إعداد قاعدة البيانات

أعد نشر خدمة Render بعد حفظ القيم.

## 5. الاختبار

1. افتح `https://YOUR-SITE.netlify.app/health` وتأكد أن الاستجابة JSON وليست صفحة Netlify 404.
2. افتح الموقع واضغط **الدخول عبر Discord**.
3. بعد العودة من Discord، افتح لوحة التحكم.
4. اختبر اختيار سيرفر تملكه، ثم أضف البوت إلى سيرفر اختبار بصلاحيات Manage Channels وManage Roles.
5. جرّب قالباً مجانياً أولاً قبل تطبيق أي قالب على سيرفر حقيقي.

## ملاحظات الأمان

- لا ترفع ملف `.env` أو Discord Bot Token أو OAuth Client Secret أو Session Secret إلى GitHub.
- لا تضع الأسرار داخل ملفات الواجهة أو متغيرات تبدأ بـ `VITE_` أو `PUBLIC_`.
- يمرر Netlify المسارات `/api/*` و`/auth/*` و`/webhooks/*` و`/health` إلى الخدمة الخلفية من خلال Function واحدة، لذلك تبقى طلبات المتصفح على نفس نطاق Netlify وتعمل جلسة تسجيل الدخول دون طلب CORS من المتصفح.
- احتفظ بقاعدة البيانات في PostgreSQL. لا تعتمد على ملفات محلية لتخزين جلسات أو إعدادات دائمة.
