# AvtoIjara — Premium Avtomobil Ijarasi Platformasi

**AvtoIjara** — qishki mavsumga moslashtirilgan zamonaviy, to'liq funksional avtomobil ijarasi web platformasi. Loyiha faqat frontend texnologiyalari asosida qurilgan bo'lib, barcha ma'lumotlar `localStorage` da xavfsiz saqlanadi va sahifa yangilanganda ham yo'qolmaydi.

---

## Asosiy imkoniyatlar

- **Qishki mavsum va bayramona atmosfera:** Yengil canvas qor yog'ish animatsiyasi (foydalanuvchi sozlamasi va `prefers-reduced-motion` qo'llab-quvvatlashi bilan), sovuq oq-ko'k va qishki shisha (glassmorphism) dizayn.
- **Katalog va aqlli filtrlash:** 8 ta tayyor avtomobil, nom bo'yicha qidirish, kategoriya va yil bo'yicha filtrlash, narx bo'yicha saralash (`Arzon → qimmat`, `Qimmat → arzon`), Sevimlilar ro'yxati.
- **Avtomobil tafsilotlari va kalkulyator:** Modal oynada kunlar soniga qarab jami narxni avtomatik hisoblash (`totalPrice = dailyPrice * days`).
- **Savat (Cart Drawer):** O'ng tomondan ochiladigan savat, kunlar sonini tahrirlash, umumiy summa, telefon raqami validatsiyasi va `Pending` statusli ariza yaratish.
- **Avtomobil taklif qilish (`/add`):** Mijozlar URL yoki rasm fayli yuklash orqali o'z avtomobillarini ijaraga taklif qilishlari mumkin (admin tasdiqlamaguncha katalogda ko'rinmaydi).
- **Autentifikatsiya (`/auth`):** Ro'yxatdan o'tish, kirish, parolni ko'rsatish/yashirish, takroriy email tekshiruvi (`"Bu akkaunt allaqachon yaratilgan!"`), himoyalangan marshrutlar (`ProtectedRoute`, `AdminRoute`).
- **Gentelella v4 uslubidagi Admin Panel (`/admin`):**
  - 6 ta dinamik KPI karta (`Total Cars`, `Total Users`, `Total Requests`, `Pending Requests`, `Approved Requests`, `Total Revenue`).
  - Avtomobillar CRUD boshqaruvi (`Create`, `Read`, `View`, `Edit`, `Delete` tasdiqlash modali bilan).
  - Mijoz arizalarini boshqarish (`Tasdiqlash` bosilganda taklif qilingan avtomobil darhol katalogga qo'shiladi; `Rad etish` tarixda saqlanadi).
  - Bildirishnomalar markazi va Admin sozlamalari.

---

## Texnologiyalar

- React 19 + Vite
- React Router DOM
- Tailwind CSS v4 + CSS3
- Lucide React Icons
- `localStorage` (JSON parse xatolaridan himoyalangan utility qatlami)

---

## O'rnatish va ishga tushirish

```bash
# 1. Bog'liqliklarni o'rnatish
npm install

# 2. Dasturni ishga tushirish
npm run dev

# 3. Ishlab chiqarish (production) uchun yig'ish
npm run build
```

---

## Admin kirish ma'lumotlari (Demo)

- **Email:** `allsher@gmail.com`
- **Parol:** `123456789`

> Eslatma: Bu frontend demo loyiha bo'lgani uchun autentifikatsiya demonstratsiya maqsadida `localStorage` orqali ishlaydi.

---

## Loyiha strukturasi

```text
avtoijara/
├── public/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── AdminLayout.jsx
│   │   ├── CarCard.jsx
│   │   ├── CarModal.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Snowfall.jsx
│   │   └── Toast.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── CarContext.jsx
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── cars.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AuthPage.jsx
│   │   ├── AddCar.jsx
│   │   ├── Profile.jsx
│   │   ├── NotFound.jsx
│   │   └── admin/
│   │       ├── Dashboard.jsx
│   │       ├── Cars.jsx
│   │       ├── Requests.jsx
│   │       └── AdminAddCar.jsx
│   ├── utils/
│   │   ├── calculations.js
│   │   ├── storage.js
│   │   └── validation.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```

---

## Screenshots (Ekran tasvirlari uchun joy)

- `[Screenshot 1]` — Qishki Hero bo'limi va Avtomobillar katalogi
- `[Screenshot 2]` — Avtomobil tafsilotlari modali va Ijara savati
- `[Screenshot 3]` — Gentelella v4 uslubidagi Admin Dashboard va KPI kartalar
- `[Screenshot 4]` — Admin CRUD Cars va Client Requests sahifalari

---

## GitHub'ga yuklash bo'yicha ko'rsatma

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/MISTER1Xuz/vazifabor.git
git push -u origin main
```

---

## AI PROMPTS

### 1. Ma'lumotlarni doimiy saqlash va xavfsiz localStorage qatlami
**NIMA:** Foydalanuvchilar, sessiya, avtomobillar, admin qo'shgan avtomobillar, mijoz arizalari, savat va foydalanuvchi sozlamalarini brauzerda doimiy saqlash tizimi.  
**QANDAY:** `localStorage` bilan ishlovchi `readStorage`, `writeStorage`, `removeStorage` va `initializeAppStorage` yordamchi funksiyalari `try/catch` orqali JSON parse xatolarini tutgan holda yozildi.  
**QAYERDA:** `src/utils/storage.js`, `src/context/AuthContext.jsx`, `src/context/CarContext.jsx`, `src/context/CartContext.jsx`

### 2. Qishki mavsum animatsiyasi va premium mijoz interfeysi
**NIMA:** Yengil qor yog'ish effekti, qishki hero bo'limi, qidiruv/saralash katalogi va aloqa formasi.  
**QANDAY:** `<canvas>` asosida 60fps `requestAnimationFrame` qor animatsiyasi (`prefers-reduced-motion` va foydalanuvchi sozlamasiga moslashuvchan), React `useMemo` orqali asl massivni o'zgartirmasdan (`[...filtered].sort(...)`) filtrlash va saralash ishlab chiqildi.  
**QAYERDA:** `src/components/Snowfall.jsx`, `src/pages/Home.jsx`, `src/components/CarCard.jsx`

### 3. Dinamik narx hisoblagich va Savat (Cart Drawer)
**NIMA:** Avtomobil tafsilotlari modalida kunlarga qarab narx hisoblash va o'ng tomondan ochiluvchi savat orqali `Pending` buyurtma rasmiylashtirish.  
**QANDAY:** `calculateTotalPrice(dailyPrice, days)` va `calculateCartTotal` funksiyalari bilan jonli summa hisoblandi, telefon validatsiyasi qo'shildi va buyurtma tasdiqlanganda savat tozalanib ariza saqlandi.  
**QAYERDA:** `src/utils/calculations.js`, `src/components/CarModal.jsx`, `src/components/CartDrawer.jsx`

### 4. Autentifikatsiya va Marshrutlarni himoyalash
**NIMA:** Login, Register, parol ko'rsatish/yashirish, takroriy akkauntni aniqlash, Admin avtomatik yo'naltirish va top-right Toast xabarlari.  
**QANDAY:** React Context va `react-router-dom` `ProtectedRoute` / `AdminRoute` himoya komponentlari hamda `ToastProvider` xabarlar tizimi yaratildi.  
**QAYERDA:** `src/pages/AuthPage.jsx`, `src/components/ProtectedRoute.jsx`, `src/components/Toast.jsx`

### 5. Gentelella v4 uslubidagi alohida Admin Dashboard
**NIMA:** Mijoz katalogidan butunlay ajratilgan Admin paneli: 6 ta dinamik KPI karta, avtomobillar CRUD jadvali, mijoz arizalarini tasdiqlash/rad etish va yangi avtomobil qo'shish sahifalari.  
**QANDAY:** `AdminLayout` va `Sidebar` ichida `Outlet` konteksti orqali global qidiruv, bildirishnomalar va sozlamalar ulandi; tasdiqlangan mijoz avtomobili `approveRequest` orqali katalogga qo'shildi.  
**QAYERDA:** `src/components/AdminLayout.jsx`, `src/components/Sidebar.jsx`, `src/pages/admin/Dashboard.jsx`, `src/pages/admin/Cars.jsx`, `src/pages/admin/Requests.jsx`, `src/pages/admin/AdminAddCar.jsx`
