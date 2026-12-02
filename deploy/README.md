# راهنمای PM2 و Nginx روی سرور اشتراکی

## تفاوت مهم سورس‌ها

خروجی سرور نشان می‌دهد `/var/www/akam-khazar` یک پروژه Next.js در ریشه با `package.json` و `src` است. این مخزن ساختار متفاوت `apps/web` و `apps/api` دارد. این دو را با کپی یا `git reset` روی هم جایگزین نکنید. دستور زیر فقط برای سورس همین مخزن است. اگر قرار است همان پروژه فعلی سرور اجرا شود، به بخش «پروژه موجود در سرور» بروید. هیچ فایلی در سرور از این محیط خودکار تغییر نکرده است؛ تغییرات این شاخه ابتدا باید به سرور منتقل شوند.

## پیش‌نیازهای مخزن حاضر

- Ubuntu، Node.js 22 LTS و npm، PM2، Nginx و PostgreSQL؛ دسترسی npm و `binaries.prisma.sh` برای Prisma لازم است.
- یک **پایگاه داده اختصاصی** و کاربر PostgreSQL با مجوز لازم برای migration داشته باشید. پورت `5433` در خروجی شما متعلق به یک سرویس موجود است؛ اتصال به آن را بدون بررسی و بدون ایجاد دیتابیس مستقل انجام ندهید. پیش از migration از پایگاه موجود بکاپ تهیه کنید. نام کاربری و رمز URL باید percent-encoded شوند.
- `holdingakamkhazar.com` باید با رکورد A به IP صحیح سرور و در صورت استفاده از AAAA، IPv6 صحیح اشاره کند. پورت‌های 80 و 443 از اینترنت باز باشند. از `www` فقط در صورت تنظیم DNS و Nginx آن استفاده کنید.
- نسخه‌ها و پورت‌ها را بررسی کنید: `node -v`, `npm -v`, `pm2 -v`, `ss -ltnp | grep -E ':3200|:4105'`. این پورت‌ها در خروجی ارسالی دیده نشده‌اند، ولی باید مجدداً بررسی شوند. فرآیند 3000، سایر سرویس‌ها و Nginx جاری را متوقف نکنید.
- پیش از هر تغییری وضعیت همه سایت‌ها و کانفیگ را بررسی کنید: `pm2 list` و `nginx -T 2>&1 | grep -n 'holdingakamkhazar.com'`. در صورت وجود کانفیگ دامنه، آن را بررسی کنید؛ کانفیگ تکراری نسازید.

در پوشه جداگانه‌ای که نسخه این مخزن را دارد:

```sh
cp -n deploy/.env.pm2.example .env
chmod 600 .env
nano .env
```

`DATABASE_URL` و `JWT_SECRET` یکتا (حداقل ۳۲ کاراکتر تصادفی) و در صورت تمایل کلید GapGPT را تنظیم کنید. رمز نمونه و placeholder پذیرفته نمی‌شوند. `DATABASE_URL` از قالب Docker (`@postgres`) برای اجرای PM2 مناسب نیست. فایل `.env` را به Git اضافه نکنید. توجه: PM2 داده محیطی API را در process environment و فایل dump خود نگه می‌دارد؛ دسترسی به حساب اجراکننده و `~/.pm2` باید محدود باشد.

پس از بررسی مقادیر و بکاپ، فرمان استقرار سرویس‌ها:

```sh
node scripts/deploy-pm2.cjs
```

اسکریپت فقط دو نام PM2 اختصاصی `akam-khazar-web` و `akam-khazar-api` را مدیریت می‌کند، تداخل نام و پورت را بررسی می‌کند، وابستگی‌ها را با lockfile نصب، Prisma Client را تولید، هر دو سرویس را build و migration و seed را روی دیتابیس تنظیم‌شده اجرا می‌کند، سپس PM2 را reload و save می‌کند. web روی `127.0.0.1:3200` و API روی `127.0.0.1:4105` اجرا می‌شوند. این اسکریپت Nginx، SSL، DNS، نصب Node/PM2 و ساخت دیتابیس را تغییر نمی‌دهد و موفقیت بدون این پیش‌نیازها تضمین نیست. `pm2 save` فهرست فعلی همه فرآیندهای کاربر PM2 را ذخیره می‌کند؛ برای حفظ اجرا پس از راه‌اندازی مجدد، خروجی `pm2 startup` را بررسی و دستور پیشنهادی آن را طبق تنظیمات کاربر اجرا کنید.

## Nginx برای همین مخزن

فقط اگر `nginx -T` نشان داد این دامنه هنوز کانفیگ فعال ندارد، از ریشه مخزن این فایل را نصب کنید؛ `cp -n` کانفیگ موجود را بازنویسی نمی‌کند:

```sh
sudo cp -n deploy/nginx-holdingakamkhazar.conf /etc/nginx/sites-available/holdingakamkhazar.com
sudo ln -s /etc/nginx/sites-available/holdingakamkhazar.com /etc/nginx/sites-enabled/holdingakamkhazar.com
sudo nginx -t && sudo systemctl reload nginx
```

اگر فایل یا symlink از قبل موجود است، ابتدا آن را بررسی کنید؛ `ln` ممکن است با خطا متوقف شود. اگر `nginx -t` ناموفق بود reload نکنید، symlink جدید را برگردانید و خطا را رفع کنید. این کانفیگ فقط HTTP اولیه است و `/api/` را به API همان مخزن می‌فرستد. تست پیش از SSL:

```sh
curl -I http://127.0.0.1:3200/
curl -fsS http://127.0.0.1:4105/api/health
curl -I -H 'Host: holdingakamkhazar.com' http://127.0.0.1/
pm2 status
pm2 logs akam-khazar-api --lines 50
```

اگر سایت عمومی در HTTP در دسترس است، دریافت SSL با دو فرمان (فرمان اول نصب ابزار و فرمان دوم صدور و تنظیم Nginx) در Ubuntu:

```sh
sudo apt update && sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d holdingakamkhazar.com
```

در درخواست Certbot، ایمیل و شرایط را وارد کنید و هدایت HTTP به HTTPS را فعال کنید. برای `www` ابتدا DNS و `server_name` را اضافه و جداگانه `-d www.holdingakamkhazar.com` به دستور دوم اضافه کنید. سپس `sudo certbot renew --dry-run` و `sudo nginx -t` را بررسی کنید. تغییر Nginx بر سایر سایت‌ها هم اثر دارد؛ قبل از reload همیشه تست کنید.

## پروژه موجود در سرور (ساختار متفاوت)

اگر هدف اجرای **همان** پروژه Next.js ریشه‌ای نمایش‌داده‌شده است، اسکریپت بالا، Prisma و کانفیگ API آن مناسب نیستند. پیش از تغییر، مالک فرآیند `127.0.0.1:3000` و دامنه فعلی را مشخص کنید:

```sh
ps -fp 1509
readlink -f /proc/1509/cwd
pm2 list
sudo nginx -T 2>&1 | grep -n 'holdingakamkhazar.com'
ss -ltnp | grep ':3200'
```

PID ممکن است عوض شده باشد؛ PID فعلی را از `ss` بگیرید. اگر مطمئن شدید پروژه سرور همان سایتی است که می‌خواهید، Node و lockfile قابل نصب است، پورت 3200 و نام PM2 آزادند و روی پروژه دیگری اثر نمی‌گذارید:

```sh
cd /var/www/akam-khazar
npm ci && npm run build && pm2 start npm --name akam-server-web -- start -- -H 127.0.0.1 -p 3200 && pm2 save
```

برای این پروژه، Nginx باید **همه مسیرها از جمله `/api`** را به `127.0.0.1:3200` بفرستد؛ از `nginx-next-only.conf` این مخزن به‌عنوان نمونه استفاده کنید، نه کانفیگ دو سرویسه. پس از تست HTTP، همان دو فرمان Certbot بالا را اجرا کنید. برای به‌روزرسانی بعدی ابتدا build و سپس `pm2 restart akam-server-web --update-env` بزنید. این مسیر تنها یک Next.js را اجرا می‌کند و امکانات Express/Prisma این مخزن را به پروژه دیگر اضافه نمی‌کند.

## ملاحظات

این پلتفرم هنوز تست کامل PostgreSQL، کنترل دسترسی، استقرار و امنیت نداشته است؛ پیش از داده واقعی به وضعیت `PROJECT_STATUS.md` و ممیزی امنیتی مراجعه کنید. محدودیت نرخ API فعلی پشت Nginx ممکن است IP مشترک ببیند. SSL به‌تنهایی آن را برای داده حساس آماده نمی‌کند.
