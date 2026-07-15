# روئین‌افزار — وب‌سایت شرکتی

سایت لوکس و مدرن آژانس هوش مصنوعی روئین‌افزار؛ ساخته‌شده با Next.js 14، TypeScript، Tailwind CSS، Framer Motion، GSAP، Three.js و Lenis.

## اجرا روی سیستم شما

```bash
npm install
npm run dev
```

سپس آدرس `http://localhost:3000` را در مرورگر باز کنید.

برای build نهایی:

```bash
npm run build
npm start
```

## تصاویر

همه‌ی تصاویر از مسیر `/public/assets/` بارگذاری می‌شوند و در کد فقط رفرنس شده‌اند (بدون تصویر آنلاین). قبل از اجرا، فایل‌های زیر را با تصاویر واقعی خودتان جایگزین کنید:

- `public/assets/hero.webp` — تصویر هیرو (سمت راست صفحه اول)
- `public/assets/about.webp` — تصویر بخش درباره ما
- `public/assets/project1.webp` تا `project6.webp` — تصاویر نمونه‌کارها
- `public/assets/og-cover.webp` — تصویر پیش‌نمایش شبکه‌های اجتماعی (1200×630)
- `public/assets/logo.webp` — لوگو برای structured data

تا زمانی که فایل واقعی جایگزین نشده، مرورگر برای آن مسیرها خطای 404 نشان می‌دهد؛ کافی‌ست یک فایل webp با همان نام در پوشه‌ی assets قرار دهید.

## ساختار پروژه

```
src/
  app/
    layout.tsx      → لایه اصلی، متادیتای سئو، فونت
    page.tsx         → چیدمان تمام بخش‌های صفحه
    globals.css      → استایل‌های سراسری، کرسر، افکت نویز
  components/
    Header.tsx, Hero.tsx, Services.tsx, About.tsx,
    WhyUs.tsx, Projects.tsx, Process.tsx, Numbers.tsx,
    Testimonials.tsx, FAQ.tsx, Contact.tsx, Footer.tsx
    CustomCursor.tsx, LoadingScreen.tsx, ScrollProgress.tsx,
    BackToTop.tsx, NoiseOverlay.tsx, SmoothScrollProvider.tsx,
    ParticleField.tsx, MagneticButton.tsx
```

## نکات فنی

- تمام متن‌ها فارسی و راست‌به‌چپ (RTL) هستند.
- کرسر سفارشی و افکت‌های مغناطیسی فقط روی دسکتاپ فعال می‌شوند (`prefers-reduced-motion` هم رعایت شده).
- بخش «درباره ما» از GSAP ScrollTrigger برای انیمیشن خط زمانی استفاده می‌کند.
- پس‌زمینه هیرو یک فیلد ذرات سبک با Three.js است که به حرکت موس واکنش نشان می‌دهد.
- اسکرول نرم با Lenis پیاده‌سازی شده است.
- برای دیپلوی می‌توانید از Vercel یا هر هاست ایرانی که Node.js را پشتیبانی می‌کند استفاده کنید.
