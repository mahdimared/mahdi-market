# mahdi MARKET

مشروع تطبيق متجر متعدد المنصات (Android و iOS) باستخدام Capacitor، ومتصل بمشروع Supabase الحالي.

## ما يتضمنه
- واجهة عربية RTL بتصميم أسود وأزرق كهربائي.
- عرض المنتجات والأقسام من قاعدة البيانات.
- سلة مشتريات محلية.
- إنشاء الطلب عبر الدالة الآمنة `place_store_order`.
- الدفع عند الاستلام فقط في الإصدار الحالي.

## بناء تلقائي من GitHub (مناسب لمن يستخدم الهاتف)
أُضيفت ملفات GitHub Actions:
- `.github/workflows/android.yml` لبناء APK تجريبي.
- `.github/workflows/ios-simulator.yml` لبناء نسخة محاكي iOS.

بعد رفع محتويات هذا المشروع إلى مستودع GitHub جديد، افتح تبويب **Actions** وشغّل **Build Android APK**. عند اكتمال البناء، افتح نتيجة التشغيل ونزّل الملف من **Artifacts** باسم `mahdi-market-android-debug`.

**ملاحظة مهمة:** ملف APK الناتج نسخة Debug للتجربة والتثبيت اليدوي، وليس إصداراً موقعاً للنشر على Google Play.

## iPhone
الملف الناتج من سير العمل الحالي مخصص لمحاكي iOS فقط، وليس IPA صالحاً للتثبيت على iPhone. إصدار IPA للتوزيع يحتاج إعداد توقيع Apple وشهادة وحساب Apple Developer.

## إعداد محلي (اختياري)
يتطلب Android: Node.js و Android Studio و Android SDK.
يتطلب iOS: جهاز macOS مع Xcode.

```bash
npm install
npx cap add android
npx cap add ios
npx cap sync
```

**تنبيه:** هذه الحزمة هي مصدر المشروع وإعدادات البناء، وليست APK أو IPA جاهزين قبل تشغيل البناء.