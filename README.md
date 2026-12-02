# DeepAI Code Persian & RTL Enhancer

افزونه و پچر بهینه‌سازی متن‌های فارسی و راست‌چین (RTL) برای نرم‌افزار دسکتاپ **DeepAI Code**.

[![GitHub Pages](https://img.shields.io/badge/Website-GitHub%20Pages-blue?style=flat&logo=github)](https://masihbxl.github.io/deepai-code-rtl/)
[![Compatibility](https://img.shields.io/badge/DeepAI%20Code-v0.3.54%2B-success)](https://github.com/MasihBXL/deepai-code-rtl)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

🌐 **صفحه معرفی و مستندات آنلاین (GitHub Pages):**  
👉 [https://masihbxl.github.io/deepai-code-rtl/](https://masihbxl.github.io/deepai-code-rtl/)

---

## 🌟 ویژگی‌ها (Features)

- **حل تداخل متن فارسی و انگلیسی:** جلوگیری از به‌هم‌ریختگی جملات هنگام استفاده هم‌زمان از اصطلاحات انگلیسی، متغیرها و فایل‌ها.
- **ایزولاسیون هوشمند کدهای درون‌خطی (`inline code`):** حفظ جهت طبیعی متغیرها و دستورات با `unicode-bidi: isolate`.
- **حفظ کامل کدهای چندخطی (Code Blocks):** تمامی بلوک‌های کد، دیف‌ها (Diff) و خروجی‌های ترمینال با ساختار استاندارد LTR چپ‌به‌راست و تراز مناسب باقی می‌مانند.
- **فونت یکپارچه وزیرمتن (Vazirmatn):** اصلاح فونت پیش‌فرض و فاصله خطوط برای خوانایی حداکثری متون طولانی.
- **تشخیص داینامیک متن در حال استریم:** اعمال سریع و بهینه راست‌چین روی پیام‌های زنده با استفاده از `MutationObserver`.
- **تشخیص جهت ورودی (Prompt Composer):** تغییر هوشمند جهت کادر ورودی هنگام تایپ به فارسی یا انگلیسی.
- **استودیو تم‌های اختصاصی (Multi-Theme Studio):** تغییر زنده ظاهر برنامه بین ۶ تم مختلف از جمله:
  - **IBM 1990 Terminal (سبز فسفری + شیدر CRT):** شبیه‌ساز کامل مانیتور IBM دهه ۱۹۹۰ با شیدر واقعی CRT (اسکن‌لاین، شبکه زیرپیکسلی RGB، درخشش فسفری، Vignette و خط اسکن متحرک).
  - **IBM 3179 Amber CRT (کهربایی ۱۹۹۰)** و **IBM DOS Blue (آبی کلاسیک ۱۹۹۰)**
  - **نئون سایبرپانک (Cyberpunk Neon)** و **نوردیک آرام (Nordic Slate)**
- **تنظیمات متنوع متن و فونت:** امکان انتخاب بین فونت **وزیرمتن استاندارد**، **تایپوگرافی ترمینال ۱۹۹۰**، **فشرده کد محور** و **درشت و خوانا**، به همراه تغییر سبک متن هدر و کادر پرامپت (`DOS 1990`، `فارسی صمیمی`، `مینیمال`).
- **دکمه شناور و کلیدهای میانبر:** امکان فعال/غیرفعال‌سازی RTL با `Ctrl + Shift + R` و باز کردن استودیو تم و متن با `Ctrl + Shift + T`.
- **شناسایی خودکار مسیر نصب (Multi-Path Detection):** جستجوی هوشمند در تمامی مسیرهای نصب استاندارد (`C:\Program Files\DeepAI Code` و `%LOCALAPPDATA%\Programs\deepai-code-desktop`) و پروسه‌های فعال سیستم.
- **ارتقای خودکار سطح دسترسی (UAC Self-Elevation):** در صورت نصب برنامه در مسیرهای نیازمند ادمین، اسکریپت‌ها به شکل خودکار درخواست Administrator می‌دهند.
- **ابزار عیب‌یابی و بستن پروسه‌های معلق (Troubleshooter):** اسکریپت اختصاصی جهت بستن پروسه‌های زامبی Electron و آزادسازی قفل فایل‌ها (`fix-stuck-apps.bat`).
- **پشتیبان‌گیری خودکار (Safety Backup):** ساخت نسخه پشتیبان از فایل اصلی برنامه قبل از اعمال هرگونه تغییر و امکان بازگردانی سریع (Restore).

---

## 🚀 نحوه نصب و اجرا (Installation)

### روش سریع با Node.js

```bash
# کلون کردن پروژه
git clone https://github.com/MasihBXL/deepai-code-rtl.git
cd deepai-code-rtl

# اعمال پچ روی DeepAI Code
npm run patch
```

### روش اجرایی با یک کلیک در ویندوز (Batch Script)

می‌توانید به راحتی روی فایل `scripts/apply-patch.bat` دابل‌کلیک کنید تا فرآیند پچ به‌صورت خودکار (با ارتقای دسترسی ادمین در صورت نیاز) اجرا شود.

---

## 🛠 ابزارهای کمکی (Utilities)

### حل مشکل باز نشدن یا فریز شدن برنامه
اگر برنامه یا پنل اکانت‌ها به دلیل قفل شدن پروسه‌های پس‌زمینه Electron باز نشد، فایل زیر را اجرا کنید:
```bash
scripts/fix-stuck-apps.bat
```
این اسکریپت تمامی پروسه‌های زامبی را می‌بندد و قفل فایل‌های موقت را پاک می‌کند.

---

## 🔄 بازگردانی به نسخه اولیه (Restore / Uninstall)

در صورت نیاز به حذف پچ و بازگشت به فایل اورجینال برنامه:

```bash
npm run restore
```

یا فایل `scripts/restore-backup.bat` را اجرا کنید.

---

## ⌨️ کلیدهای میانبر (Shortcuts)

| کلید میانبر | عملکرد |
|---|---|
| `Ctrl + Shift + R` | فعال / غیرفعال کردن حالت RTL در محیط برنامه |
| `Ctrl + Shift + T` | باز / بسته کردن استودیو تم، شیدر CRT و نوع متن |

---

## 📄 لایسنس (License)

این پروژه تحت مجوز [MIT](LICENSE) منتشر شده است.
