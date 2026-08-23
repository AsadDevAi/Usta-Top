# UstaTop — Frontend

"Ko'nikma pasporti" — hunarmand/ustalar uchun video-portfolio platformasi frontendi. Ustalar o'z ishi haqida video yuklaydi, AI yordamida professional tavsif va xizmat teglari generatsiya qilinadi; mijozlar ustalar ro'yxatini ko'rib, buyurtma so'rovi yuboradi.

## Stack
- React (Vite)
- React Router
- Clerk (autentifikatsiya)
- Vanilla CSS (dark/light theme, sanoat-uslub dizayn)

## Ishga tushirish
```bash
npm install
cp .env.example .env   # qiymatlarni to'ldiring
npm run dev
```
Dev server manzili: `http://localhost:5177`

## .env
```
VITE_CLERK_PUBLISHABLE_KEY=
VITE_API_URL=http://localhost:5004
```

## Sahifalar
| Route | Tavsif |
|---|---|
| `/` | Tanishtiruv + CTA |
| `/dashboard` | Rolga qarab: usta — profil holati + so'rovlar; mijoz — ustalar grid |
| `/masters/new` | Usta profili + video yuklash formasi |
| `/masters/:id` | Profil tafsiloti + mijoz uchun so'rov formasi |

Har bir `.env` o'zgarishidan so'ng dev serverni qayta ishga tushiring.
