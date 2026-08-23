# UstaTop — Backend

"Ko'nikma pasporti" — hunarmand/ustalar (elektrik, santexnik va h.k.) uchun video-portfolio platformasi. An'anaviy CV bu kasblar uchun ishlamaydi, mahorat asosan og'zaki tavsiyalar orqali tarqaladi. UstaTop ustalarga video + AI orqali generatsiya qilingan professional tavsif va xizmat teglari bilan raqamli "ko'nikma pasporti" yaratish imkonini beradi; mijozlar esa ustalarni ko'rib, to'g'ridan-to'g'ri buyurtma so'rovi yuboradi.

## Stack
- Node.js + Express
- MongoDB Atlas + Mongoose
- Clerk (autentifikatsiya, rol: usta / mijoz)
- Cloudinary (video saqlash)
- Gemini API (`gemini-3.6-flash`) — xom tavsifni professional matn + xizmat teglariga aylantirish

## Ishga tushirish
```bash
npm install
cp .env.example .env   # qiymatlarni to'ldiring
npm start
```
Server manzili: `http://localhost:5004` (yoki `.env` dagi `PORT`)

## .env
```
PORT=5004
MONGODB_URI=
CLERK_SECRET_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
GEMINI_API_KEY=
```

## API
| Method | Endpoint | Ruxsat | Tavsif |
|---|---|---|---|
| GET | `/` | ochiq | health check |
| POST | `/api/masters` | usta | profil yaratish (video + AI tavsif/teg) |
| GET | `/api/masters` | auth | barcha usta profillari |
| GET | `/api/masters/:id` | auth | profil tafsiloti |
| POST | `/api/masters/:id/orders` | mijoz | buyurtma so'rovi yuborish |
| GET | `/api/masters/me/orders` | usta | o'ziga kelgan so'rovlar |
