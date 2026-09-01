# Mustaqillik 35 yil — Tabriknoma (WebInvite shabloni)

Lovable'da qilingan `uzbek-festivity-cards` loyihasidan tozalab, oddiy Vite + React + TypeScript + Tailwind v4 shakliga o'tkazilgan versiya. WebInvite (`ruxshonazakiryayeva/webinvite`) stackiga to'g'ridan-to'g'ri mos.

## Nima o'zgardi (asl Lovable loyihasiga nisbatan)

- `@lovable.dev/vite-tanstack-config`, TanStack Start (SSR), `nitro`/Cloudflare build — hammasi olib tashlandi. O'rniga oddiy `vite` + `@vitejs/plugin-react` + `react-router-dom`.
- Barcha Lovable meta teglar (`title: "Lovable App"`, `twitter:site: "@Lovable"`, va h.k.) WebInvite branding bilan almashtirildi.
- Lovable Cloud'ga bog'liq fayllar butunlay olib tashlandi: `lovable-error-reporting.ts`, `previewAuthStorage.ts` (postMessage orqali Lovable editoriga login broker qilardi), `cron-auth.ts` (`LOVABLE_CRON_SECRET`).
- Supabase client soddalashtirildi: endi standart Vite konvensiyasi — `VITE_SUPABASE_URL` va `VITE_SUPABASE_ANON_KEY`.
- `.asset.json` fayllar (Lovable'ning R2 storage havolalari) oddiy `.png` fayllarga almashtirildi.

## ⚠️ Muhim: rasm fayllari

Asl repoda haqiqiy rasmlar yo'q edi — faqat Lovable'ning ichki CDN'iga (`/__l5e/assets-v1/...`) ishora qiluvchi `.asset.json` metadata fayllari bor edi. Bu URL faqat Lovable serverida ishlaydi, boshqa joyda broken image bo'ladi.

`src/assets/` папкасидаги 7 та rasm (`cover-35.png`, `hero-flag.png`, `gal1–5.png`) — vaqtinchalik placeholder (ko'k fon + matn). **Asl dizaynni ko'rish uchun Lovable preview'dan (`https://uzbek-festivity-cards.lovable.app`) skrinshot olib, yoki mos milliy bayram rasmlarini topib, shu fayllarni almashtiring** (xuddi shu nomlar bilan, `src/assets/` ichida).

## O'rnatish

```sh
npm install
cp .env.example .env
# .env faylga o'zingizning Supabase URL va anon key'ingizni yozing
npm run dev
```

## Supabase sozlash

1. O'zingizning Supabase project'ingizda `supabase/migrations/greetings_table.sql` faylini SQL Editor orqali ishga tushiring (bitta jadval: `greetings`, RLS bilan — anon foydalanuvchi o'qish/yozish qila oladi, faqat shu jadvalga).
2. Project Settings → API dan `Project URL` va `anon public` key'ni oling, `.env` ga qo'ying.

## WebInvite'ga integratsiya

Bu loyiha alohida standalone SPA sifatida qurilgan (`webinvite-uz` shablonlaridan biri kabi). WebInvite'ning asosiy repo'siga qo'shish uchun eng oson yo'l:

- **Alohida shablon sifatida**: `GreetingExperience.tsx`, `MusicPlayer.tsx`, `Particles.tsx`, `i18n.ts` fayllarini WebInvite'dagi boshqa shablonlar joylashgan papkaga (`royal-night`, `modern-minimal` yonida) ko'chiring, `blocks.css`/`blocks.tsx` dan foydalanadigan qismlarini moslashtiring.
- **Alohida route sifatida**: agar WebInvite React Router ishlatsa, `/tabrik/:slug` route'ini asosiy router'ga qo'shish yetarli.

Ranglar (`--uz-blue`, `--uz-green`, `--gold` va h.k.) `styles.css`da alohida belgilangan — WebInvite'ning umumiy `blocks.css`iga ziddiyat bo'lmasligi uchun tekshirib chiqing.
