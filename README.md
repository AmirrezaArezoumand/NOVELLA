<div align="center">

# NOVELLA

**Elegance in Every Detail.**

پیش‌نمایش فروشگاه زیورآلات و اکسسوری · A preview storefront for fashion jewelry

### [🔗 مشاهده‌ی آنلاین: novella-neon.vercel.app](https://novella-neon.vercel.app)

[![CI](https://github.com/AmirrezaArezoumand/NOVELLA/actions/workflows/ci.yml/badge.svg)](https://github.com/AmirrezaArezoumand/NOVELLA/actions/workflows/ci.yml)

</div>

> **نسخه‌ی نمایشی است.** محصولات، قیمت‌ها، کد تخفیف و سفارش‌ها آزمایشی‌اند. هیچ پرداختی انجام
> نمی‌شود و هیچ کالایی ارسال نمی‌شود.

| صفحه‌ی اصلی (روشن) | فروشگاه (تیره) |
|---|---|
| ![صفحه‌ی اصلی](docs/screenshots/home-light.jpg) | ![فروشگاه](docs/screenshots/shop-dark.jpg) |

<div align="center">
  <img src="docs/screenshots/product-mobile.jpg" width="260" alt="صفحه‌ی محصول در موبایل">
  <img src="docs/screenshots/home-mobile-dark.jpg" width="260" alt="صفحه‌ی اصلی در موبایل، تم تیره">
</div>

## امکانات

- رابط فارسی و راست‌چین، واکنش‌گرا با نوار پایین در موبایل
- تم روشن، تیره و هماهنگ با سیستم
- فروشگاه با جستجوی سازگار با حروف عربی و فارسی، فیلتر و مرتب‌سازی
- صفحه‌ی محصول با انتخاب سایز یا طول زنجیر
- سبد خرید و علاقه‌مندی‌ها (ذخیره در مرورگر)
- تسویه‌حساب آزمایشی با کد تخفیف `NOVELLA10`
- مقایسه‌ی تا سه محصول، مجله، سؤالات متداول، راهنمای سایز و صفحه‌های قوانین (پیش‌نویس)

## فناوری‌ها

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · pnpm + Turborepo · Vitest · Prisma + PostgreSQL (طرح پایه)

## اجرا روی سیستم خودتان

نیازمندی: Node.js 22 و pnpm 10.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

| دستور | کار |
|---|---|
| `pnpm lint` | بررسی کد |
| `pnpm typecheck` | بررسی نوع‌ها |
| `pnpm test` | تست‌ها |
| `pnpm build` | ساخت نسخه‌ی نهایی |

## ساختار

```text
apps/storefront     فروشگاه (Next.js)
packages/utils      پول، متن فارسی و اعتبارسنجی
packages/types      نوع‌های مشترک
packages/database   اسکیمای Prisma و مایگریشن
docs/               معماری، دیتابیس، دیزاین‌سیستم و امنیت
```

## محدودیت‌های فعلی

هنوز حساب کاربری، پرداخت واقعی، پنل مدیریت، API و نسخه‌ی انگلیسی ساخته نشده است. تصاویر موقت و
کم‌کیفیت‌اند. جزئیات در [ROADMAP.md](ROADMAP.md) و [CHANGELOG.md](CHANGELOG.md).

## گردش کار گیت

شاخه‌ها از `develop` ساخته و با Pull Request ادغام می‌شوند؛ `main` نسخه‌ی منتشرشده است.
پیام کامیت‌ها طبق [Conventional Commits](https://www.conventionalcommits.org) است.

## Deployment (Vercel)

Live at <https://novella-neon.vercel.app>, built from `main` with Root Directory `apps/storefront`.
Automatic redeploys on push require the Vercel GitHub app to be connected to this repository.
