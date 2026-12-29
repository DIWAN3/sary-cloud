# إعداد خدمة SARY CLOUD الخلفية

تُستخدم هذه الخدمة لتشغيل Express API واتصال Discord Gateway الدائم وقاعدة PostgreSQL. واجهة الموقع العامة تُنشر على Netlify؛ راجع [NETLIFY-DEPLOY-AR.md](NETLIFY-DEPLOY-AR.md).

## 1. إنشاء خدمة Render

1. افتح Render: https://dashboard.render.com/
2. اختر **New → Blueprint**.
3. اربط مستودع GitHub: https://github.com/DIWAN3/sary-cloud
4. اختر الفرع `main` ثم اضغط **Apply**.
5. سيقرأ Render ملف `render.yaml` وينشئ خدمة Node.js وقاعدة PostgreSQL. يعيد أمر البناء تجميع أرشيف المصدر الموجود في `source/` ثم يثبت الاعتماديات.

## 2. متغيرات البيئة

في خدمة Render عيّن:
- `APP_URL`: عنوان موقع Netlify النهائي، مثل `https://YOUR-SITE.netlify.app`.
- `DISCORD_CLIENT_ID`: Client ID لتطبيق SARY CLOUD.
- `DISCORD_CLIENT_SECRET`: OAuth Client Secret.
- `DISCORD_REDIRECT_URI`: `https://YOUR-SITE.netlify.app/auth/discord/callback`.
- `DISCORD_BOT_TOKEN`: توكن بوت SARY Public المستقل.
- `DATABASE_URL`: يُربط تلقائياً من قاعدة PostgreSQL التي ينشئها Blueprint.
- `SESSION_SECRET`: يولّده Blueprint تلقائياً. يجب أن يكون عشوائياً وبطول 32 حرفاً على الأقل.
- `PGSSL`: اترك قيمة Blueprint ما لم يتطلب موفر PostgreSQL غير ذلك.

تُضبط مفاتيح Stripe اختيارياً إذا قررت تفعيل الدفع.

## 3. إعداد Discord OAuth

في Discord Developer Portal افتح تطبيق SARY Public ثم OAuth2 وأضف Redirect URL التالي حرفياً:
`https://YOUR-SITE.netlify.app/auth/discord/callback`

يجب أن يطابق `DISCORD_REDIRECT_URI` في Render.

## 4. ربط Netlify بالخلفية

في Netlify → Site configuration → Environment variables أضف:
- `SARY_API_ORIGIN`: عنوان خدمة Render الأساسي فقط، مثال `https://YOUR-SARY-CLOUD.onrender.com`.

لا تضف مساراً أو شرطة مائلة أو مفاتيح سرية إلى هذه القيمة. أعد نشر Netlify بعد تغيير المتغير.

## 5. صلاحيات بوت Discord

أضف بوت SARY Public إلى السيرفرات التي تريد إدارة قوالبها. امنحه Manage Channels وManage Roles وView Channels. لا تمنحه Administrator بشكل افتراضي. يجب أن يكون ترتيب رتبة البوت أعلى من الرتب التي ينشئها أو يديرها.

## 6. الاختبار

- افتح عنوان Netlify متبوعاً بـ `/health`، ويجب أن تظهر استجابة JSON من خدمة الخلفية.
- اختبر تسجيل الدخول عبر Discord.
- اختر سيرفر اختبار تملكه.
- أضف البوت إلى سيرفر الاختبار، ثم جرّب قالباً مجانياً قبل أي سيرفر فعلي.

## حماية الأسرار

لا ترفع `.env` أو Bot Token أو OAuth Client Secret أو Session Secret أو مفاتيح Stripe إلى GitHub. أدخل أسرار OAuth والبوت وقاعدة البيانات على Render فقط. لا تضع أي سر في HTML أو JavaScript أو متغيرات Frontend عامة.
