# UstaTop

UstaTop — mijozlarni malakali ustalar (elektrik, santexnik, quruvchi va h.k.) bilan bog'laydigan platforma. Ustalar o'z ishlari haqida video va qisqa xom tavsif yuklaydi, sun'iy intellekt (Google Gemini) esa shu ma'lumotlar asosida professional tavsif matni va xizmat teglarini avtomatik yaratadi. Mijozlar profillarni ko'rib, to'g'ridan-to'g'ri so'rov yuborishi mumkin.

## Loyiha tuzilishi

Monorepo ikkita mustaqil qismdan iborat:

- **[ustatop-backend/](ustatop-backend/)** — Express.js REST API
- **[ustatop-frontend/](ustatop-frontend/)** — React (Vite) SPA

## Texnologiyalar

**Backend:**
- Express.js + MongoDB (Mongoose)
- Clerk — autentifikatsiya va rol boshqaruvi (`master` / `client`)
- Cloudinary — video fayllarni saqlash
- Google Gemini API — tavsif matni va teglarni avtomatik generatsiya qilish
- Multer — video yuklashni qabul qilish

**Frontend:**
- React 19 + Vite
- React Router
- Clerk React — login/signup va sessiya boshqaruvi

## Asosiy funksiyalar

- Usta profil yaratadi: xizmat turi, qisqa xom tavsif va ish videosi yuklanadi
- Gemini AI xom tavsifdan professional tavsif va 3–5 ta xizmat tegini generatsiya qiladi
- Video Cloudinary'ga yuklanadi, profil MongoDB'da saqlanadi
- Mijozlar barcha usta profillarini ko'radi, tanlangan ustaga so'rov (buyurtma) yuboradi
- Ustalar o'ziga kelgan so'rovlarni boshqaruv panelida (dashboard) ko'radi

## Ishga tushirish

### Talablar

- Node.js
- MongoDB (masalan, MongoDB Atlas)
- Clerk, Cloudinary va Google Gemini API kalitlari

### Backend

```bash
cd ustatop-backend
npm install
cp .env.example .env   # kalitlarni to'ldiring
npm run dev
```

Kerakli muhit o'zgaruvchilari (`ustatop-backend/.env`):

```
PORT=5004
MONGODB_URI=
CLERK_SECRET_KEY=
CLERK_PUBLISHABLE_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
GEMINI_API_KEY=
```

### Frontend

```bash
cd ustatop-frontend
npm install
cp .env.example .env   # kalitlarni to'ldiring
npm run dev
```

Kerakli muhit o'zgaruvchilari (`ustatop-frontend/.env`):

```
VITE_CLERK_PUBLISHABLE_KEY=
VITE_API_URL=http://localhost:5004
```

## API endpointlari

| Metod | Yo'l | Tavsif |
|---|---|---|
| `POST` | `/api/masters` | Yangi usta profili yaratish (video + AI tavsif) |
| `GET` | `/api/masters` | Barcha usta profillarini olish |
| `GET` | `/api/masters/:id` | Bitta profilni olish |
| `GET` | `/api/masters/me/orders` | Ustaga kelgan so'rovlar ro'yxati |
| `POST` | `/api/masters/:id/orders` | Ustaga so'rov (buyurtma) yuborish |
