# Money Heist Telegram Mini App — Cloudflare Pages


این بسته برای MVP فعلی ساخته شده: HTML استاتیک + یک Cloudflare Pages Function برای API دمو.
**توجه:** API فعلی فقط فرمت آیدی را بررسی و پیام نمایشی برمی‌گرداند. به اینستاگرام متصل نیست و درباره اعتبار واقعی حساب نتیجه نمی‌دهد.

## انتشار سریع از Cloudflare Pages (بدون نصب ابزار)
1. فایل ZIP را استخراج کنید.
2. در داشبورد Cloudflare وارد **Workers & Pages** شوید.
3. **Create application → Pages → Upload assets / Direct Upload** (نام گزینه‌ها ممکن است در UI کمی فرق کند).
4. یک پروژه جدید بسازید و محتویات پوشه پروژه را آپلود کنید. `index.html` باید در ریشه فایل‌های آپلودی باشد و پوشه `functions` هم کنار آن قرار بگیرد.
5. Deploy را بزنید و آدرس `*.pages.dev` را باز کنید.
6. برای Mini App، آدرس HTTPS سایت را نگه دارید.

> اگر Direct Upload در داشبورد شما Functions را پشتیبانی نکند، از روش Git integration استفاده کنید: این پوشه را به یک repository GitHub push کنید، سپس Cloudflare Pages را به repo متصل کنید تا Pages Functions (`functions/api/analyze.js`) فعال شود.


## اتصال به تلگرام
1. در تلگرام، به `@BotFather` بروید و `/mybots` را اجرا کنید.
2. ربات خودتان را انتخاب کنید.
3. تنظیم Mini App / Web App را باز کنید و URL منتشرشده از Cloudflare Pages را ثبت کنید (برای تنظیم منوی ربات، Menu Button را انتخاب کنید و URL را وارد کنید؛ در صورت نمایش گزینه Web App).
4. لینک ربات را باز کنید و دکمه Mini App را تست کنید.


## مسیر فایل‌ها
- `index.html`: رابط کاربری، SDK تلگرام و درخواست API
- `functions/api/analyze.js`: endpoint دمو در مسیر `/api/analyze`

## تست API
در مرورگر Mini App آیدی وارد کنید و «شروع بررسی» را بزنید. در صورت استقرار Functions، endpoint به صورت `POST /api/analyze` پاسخ JSON می‌دهد.\n

## پیش از استفاده عمومی
- برای بررسی واقعی حساب‌ها، منبع داده قانونی و قابل‌اعتماد و منطق تحلیل واقعی لازم است.
- اعتبارسنجی Telegram `initData` سمت سرور و سیاست حفظ حریم خصوصی را اضافه کنید، اگر به هویت/داده تلگرام تکیه می‌کنید.
- از نگهداری توکن‌ها در HTML خودداری کنید. Secretها باید فقط در تنظیمات Worker/Pages و Environment Variables باشند.
