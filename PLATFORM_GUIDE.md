# راهنمای پلتفرم آکام خزر

آدرس‌ها بر اساس دامنه `holdingakamkhazar.com` نوشته شده‌اند. پیشوند `https://` زمانی قابل استفاده است که گواهی SSL روی سرور واقعاً صادر و فعال شده باشد. بخشی از پلتفرم نسخه اولیه است؛ «در حال توسعه» به معنی سامانه عملیاتی کامل نیست.

## ورود و پنل‌ها

| بخش | مسیر | وضعیت |
|---|---|---|
| ورود و ثبت‌نام | `/login` | ثبت‌نام عمومی با نقش CUSTOMER و ورود با ایمیل؛ نقش مدیر از ثبت‌نام عمومی ایجاد نمی‌شود. |
| پنل کاربری | `/dashboard` | نمای اولیه؛ پروفایل و سایر منوها عمدتاً در حال توسعه‌اند. |
| پنل مدیریت | `/admin` | برای ADMIN و CEO؛ آمار محدود موجود، درخواست‌های مشاوره و دسترسی به واحدها. بیشتر منوهای ERP هنوز در حال توسعه‌اند. |
| کاربران و نقش‌ها | `/admin/users` | مشاهده و جست‌وجو برای ADMIN/CEO؛ تغییر نقش فقط برای ADMIN. |
| عضویت واحدی | `/admin/users/<user-id>/memberships` | از صفحه کاربران وارد شوید؛ فقط ADMIN. مجوز مشاهده به گردش کار متصل است؛ سایر مجوزها هنوز تفویض عملیات نمی‌کنند. |
| مدیریت محتوا | `/admin/cms` | فقط ADMIN؛ پیش‌نویس، انتشار و بایگانی عنوان و متن معرفی صفحه اصلی، نه CMS کامل. |
| کارتابل و گردش کار | `/workflow` | ثبت، ارجاع و تغییر وضعیت در کد فعلی فقط ADMIN/CEO؛ مشاهده کارکنان براساس عضویت/تخصیص. کانبان، SLA و پیوست هنوز در حال توسعه‌اند. |
| دستیار | `/ai` | چت عمومی؛ نیازمند کلید GapGPT و پشتیبانی سرویس از بررسی مدل. پاسخ واقعی و دسترسی به سرویس باید در سرور جداگانه آزموده شوند. |

### ساخت حساب مدیر اولیه در استقرار PM2

فقط اگر حساب ADMIN هنوز وجود ندارد، روی سرور و پس از بررسی فایل `.env` واقعی:

```bash
cd /var/www/akam-khazar/apps/api
read -r -p 'Admin email: ' ADMIN_EMAIL
read -r -s -p 'Admin password (12+ characters): ' ADMIN_PASSWORD; echo
export ADMIN_EMAIL ADMIN_PASSWORD
node -e 'require("dotenv").config({path:"../../.env"}); const r=require("node:child_process").spawnSync("./node_modules/.bin/tsx",["prisma/create-admin.ts"],{stdio:"inherit",env:process.env}); process.exit(r.status ?? 1)'
unset ADMIN_EMAIL ADMIN_PASSWORD
```

ایمیل و رمز واقعی را در چت نفرستید. این دستور کاربر موجود را ارتقا نمی‌دهد؛ اگر ایمیل قبلاً وجود داشته باشد، خطا می‌دهد. پس از ساخت، از `/login` وارد شوید و `/admin` را باز کنید. JWT فعلاً در localStorage نگهداری می‌شود؛ برای استقرار داده حساس ممیزی امنیتی و تکمیل نشست امن لازم است.

## بخش‌های عمومی

- معرفی: `/`، `/about`، `/mission`، `/organization`، `/managers`، `/departments`، `/services`.
- پروژه و سرمایه‌گذاری: `/projects`، `/investment`، `/partnership`، `/barter`، `/barter-calculator`.
- املاک و معماری: `/properties`، `/property-request`، `/architecture`، `/portfolio`.
- آموزش و تجارت: `/academy`، `/brands`، `/store`، `/exhibition`، `/packages`، `/catalog`.
- رسانه و ارتباط: `/podcast`، `/news`، `/careers`، `/contact`، `/ai`.

فرم مشاوره در `/contact` و برخی صفحات خدمات از API درخواست‌ها استفاده می‌کند؛ در داشبورد مدیریت فهرست آخرین درخواست‌ها نمایش داده می‌شود. بسته‌ها از API خوانده می‌شوند و هنگام نبود سرویس، داده نمونه با برچسب نمایش داده می‌شود. ماشین‌حساب تهاتر صرفاً برآورد اختلاف دو عدد است، نه قرارداد یا ارزیابی مالی. بسیاری از صفحات فهرست و جزئیات هنوز محتوای واقعی ندارند و «در حال توسعه» هستند. تصاویر معماری/دپارتمان/بسته جنبه مفهومی دارند و پروژه واقعی محسوب نمی‌شوند.

## دپارتمان‌های عمومی و مدیریت اولیه

| دپارتمان | صفحه عمومی | فضای مدیریتی اولیه |
|---|---|---|
| ساخت‌وساز | `/departments/construction` | `/admin/units/construction` |
| سرمایه‌گذاری و تهاتر | `/departments/investment` | `/admin/units/investment` |
| بازاریابی و فروش | `/departments/marketing` | `/admin/units/marketing` |
| املاک | `/departments/real-estate` | `/admin/units/real-estate` |
| معماری | `/departments/architecture` | `/admin/units/architecture` |
| آموزش | `/departments/academy` | `/admin/units/academy` |
| باشگاه برندها | `/departments/brands` | `/admin/units/brands` |
| فروشگاه | `/departments/store` | `/admin/units/store` |

بخش‌های ستادی: `/admin/units/finance`، `/admin/units/contracts`، `/admin/units/pr`، `/admin/units/it`، `/admin/units/support` و `/admin/units/advisors`. صفحات واحدها در وضعیت فعلی فقط ثبت عمومی عنوان، توضیح، وضعیت، جست‌وجو و بایگانی دارند؛ سامانه تخصصی هر واحد کامل نیست و دسترسی به آنها برای ADMIN/CEO است.

## وضعیت آزمایش و امنیت

طبق خروجی ارسالی سرور، پنج migration و seed موفق شدند و سرویس‌های PM2 و endpoint سلامت API پاسخ داده‌اند. این امر به معنی آزمون کامل احراز هویت، مجوزها، عملیات دیتابیس، SSL یا GapGPT نیست. پیش از استفاده با داده واقعی، کنترل دسترسی، پشتیبان‌گیری، امنیت نشست، TLS و ممیزی امنیتی را تکمیل و آزمون کنید. اطلاعات بیشتر در `PROJECT_STATUS.md` و راهنمای استقرار در `deploy/README.md` است.
