# منصة الأوائل

منصة تعليمية متعددة المدرسين، موقع ثابت على GitHub Pages + Firebase (تسجيل دخول وقاعدة بيانات).

## الصفحات

| الصفحة | لمين |
| --- | --- |
| `index.html` | كتالوج الكورسات: تصفية بالمرحلة والمادة + قسم المدرسين |
| `teacher.html?id=` | صفحة المدرس: بياناته + كل كورساته |
| `course.html?id=` | صفحة الكورس: الغلاف، الوصف، السعر، تفعيل الكود، ومحتوى الكورس |
| `login.html` | دخول المدرسين والإدارة + إنشاء حساب مدرس |
| `dashboard.html` | لوحة التحكم (حسب الدور: أدمن / مدرس) |

## البنية

- `assets/config.js` — إعدادات مشروع Firebase (apiKey و projectId…). هذه ليست أسرارًا؛ الأمان كله في قواعد Firestore.
- `assets/data.js` — قراءة البيانات العامة (كورسات/مدرسون) عبر Firestore REST بدون تحميل SDK في صفحات الطلبة، مع كاش ٥ دقائق.
- `assets/ui.js` — كروت الكورسات والعناصر المشتركة.
- `firestore.rules` — قواعد الأمان (المصدر الرسمي للحماية).
- `firebase.json` / `.firebaserc` — لنشر القواعد بأمر `firebase deploy --only firestore:rules`.

## البيانات

- `teachers/{id}`: `name, subject, bio, photo, whatsapp, ownerUid`
- `courses/{id}`: `teacherId, teacherName, title, desc, subject, stage, grade, price, cover, status, lessons[], ownerUid`
- `codes/{CODE}`: `courseId, courseTitle, used, usedAt, createdAt`
- `users/{uid}`: `role: admin | teacher, name, email`

## الأدوار

- **أدمن**: يضيف مدرسين، يضيف كورس لأي مدرس، يولّد أكواد، ويشوف الأكواد المستخدمة.
- **مدرس**: بيسجل حساب بنفسه من `login.html`، وبعدها يضيف/يعدل كورساته وبياناته.
- **طالب**: مفيش حساب. بيدخل بكود اشتراك على صفحة الكورس، والكود بيتفعّل مرة واحدة.

## حدود النسخة الحالية

- التفعيل بالكود بيتخزن في متصفح الجهاز (`localStorage`)، زي أنظمة الأكواد المعتادة: الكود نفسه مبيتفعّلش مرتين، لكن لو مسح بيانات المتصفح هيتفعل تاني بكود جديد.
- رفع صور الأغلفة بالملف مش مدعوم (Firebase Storage بيتطلب خطة مدفوعة)؛ حاليًا بيتاخد رابط صورة.
- مفيش صفحة دفع أونلاين؛ الاشتراك بكود.
