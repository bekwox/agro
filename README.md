# AgroYordam AI — Vercel’ga Joylashtirish Qo‘llanmasi

**Smart Agriculture. Better Soil. Higher Yields.**  
*Founder: Eraliyev Muhammadjon*

## Loyiha tuzilmasi (Vercel uchun)

- `src/` — Vite + React frontend (`dist/` papkasiga yig‘iladi)
- `api/index.ts` — Vercel Serverless Function (`/api/health`, `/api/weather`, `/api/gemini/*`)
- `vercel.json` — API rewrite’lar, SPA fallback (`/index.html`), kesh va xavfsizlik sarlavhalari
- `server.ts` — faqat mahalliy (`npm run dev`) ishga tushirish uchun server

## Vercel’ga joylashtirish qadamlari

1. Loyihani GitHub repozitoriyangizga yuklang.
2. [Vercel](https://vercel.com/new) sahifasida **Import Project** orqali repozitoriyani tanlang.
3. Build sozlamalari `vercel.json` dan avtomatik olinadi:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Settings → Environment Variables** bo‘limiga quyidagi o‘zgaruvchini qo‘shing:
   - `GEMINI_API_KEY` — Gemini API kalitingiz
   - `APP_URL` *(ixtiyoriy)* — Vercel domeningiz (masalan, `https://agroyordam.vercel.app`)
5. **Deploy** (yoki env qo‘shgach **Redeploy**) tugmasini bosing.

## Tekshirish

Deploy tugagach quyidagi manzilni ochib server ishlashini tekshiring:

- `https://<sizning-domen>.vercel.app/api/health` — `"status": "ok"` va `"hasApiKey": true` qaytishi kerak.
