<div align="center">

# 💕 LoveStory — Website Kenangan & Dashboard Pasangan

<p align="center">
  <strong>Abadikan Setiap Detik Berharga, Rayakan Momen Cinta Berdua Secara Digital & Eksklusif ✨</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Firebase-Firestore_%26_Auth-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Netlify-Ready-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Netlify" />
  <img src="https://img.shields.io/badge/License-MIT-pink?style=for-the-badge" alt="License" />
</p>

<br />

<img src="./public/gifs/dudububu15.gif" width="130" alt="LoveStory Mascot" />

</div>

---

## 📖 Tentang LoveStory

**LoveStory** adalah aplikasi web kenangan pasangan modern berbasis *Ultra-Aesthetic Romantic Glassmorphism* yang dirancang khusus untuk mempererat hubungan cinta. Dilengkapi fitur sinkronisasi real-time antar pasangan, penghitung hari cinta otomatis, pengingat **Mensiv Bulanan & Anniversary**, galeri polaroid interaktif, linimasa momen, surat cinta romantis, hingga pemutar musik favorit.

---

## ✨ Fitur Unggulan

### 💑 1. Hubungan Pasangan Real-Time (*Partner Pairing*)
- **Kode Undangan 6 Karakter**: Cukup bagikan kode unik untuk terhubung secara instan dan aman.
- **Satu Akun, Satu Pasangan**: Sinkronisasi data real-time menggunakan Firebase Firestore.
- **Status Live**: Menampilkan status aktif berpasangan dengan avatar bercahaya (*glow aura*).

### 📊 2. Dashboard Pasangan Estetik (*Full Responsive*)
- **Penghitung Hari Cinta (*Live Days Counter*)**: Menghitung otomatis total hari, bulan, minggu, hingga jam bersama.
- **🎂 Hub Mensiv Bulanan (*Monthiversary*)**: Hitung mundur otomatis menuju tanggal jadian bulanan berikutnya (misal: *Mensiv ke-9 tinggal 1 hari lagi!*) lengkap dengan animasi selebrasi di Hari-H.
- **✨ Hub Anniversary Tahunan**: Hitung mundur otomatis menuju ulang tahun jadian tahunan.
- **Tautan Eksklusif**: Salin link website cinta kalian dengan sekali klik (*Instant Copy Feedback*).

### 🌸 3. Love Page — Halaman Web Kenangan Storytelling
- **Alur Cerita Mengalir (*Continuous Storytelling*)**: Seluruh konten tersusun berurutan ke bawah tanpa perlu tab-tab terpisah, memberikan pengalaman membaca yang intim dan romantis.
- **📸 Galeri Foto Polaroid Interaktif**: Dilengkapi kompresi gambar instan client-side (*canvas compression <100ms*) dan tampilan *Lightbox Zoom*.
- **✨ Linimasa Perjalanan Cinta (*Timeline Milestones*)**: Catatan perjalanan kencan pertama, liburan, dan momen berharga berurutan kronologis.
- **💌 Surat Cinta Tulus**: Ungkapan isi hati dengan font tulisan tangan (*handwriting*) yang mendukung mode privat atau publik.
- **🎯 Wishlist Impian Berdua**: Daftar impian bersama lengkap dengan checklist interaktif dan status penyelesaian.
- **🎵 Soundtrack Kisah Kami**: Pemutar video YouTube terintegrasi untuk lagu tema cinta kalian.

### 🎨 4. Desain & Maskot Lucu (*Dudu & Bubu Animations*)
- Stiker maskot animasi Dudu & Bubu di setiap sudut halaman yang membuat pasangan gemas dan tersenyum.
- Efek partikel kaca (*glassmorphism*), kilauan (*sparkles*), dan palet warna pastel marshmallow yang memanjakan mata di perangkat HP, Tablet, maupun Laptop.

---

## 🛠️ Tech Stack

| Kategori | Teknologi |
|---|---|
| **Frontend Framework** | [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) + Vanilla CSS Custom Tokens |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) + Canvas Sparkles |
| **Backend & DB** | [Firebase Authentication](https://firebase.google.com/) & [Cloud Firestore](https://firebase.google.com/docs/firestore) |
| **State Management** | [Zustand](https://github.com/pmndrs/zustand) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Date Utility** | [date-fns](https://date-fns.org/) |
| **Deployment** | [Netlify](https://www.netlify.com/) |

---

## 🚀 Panduan Memulai (*Quick Start*)

### 1. Clone Repository
```bash
git clone https://github.com/WiMProject/lovestory.git
cd lovestory
```

### 2. Install Dependensi
```bash
npm install
```

### 3. Konfigurasi Firebase
Buat file `.env` di root direktori (salin dari `.env.example`) dan masukkan kredensial Firebase milikmu:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Jalankan di Mode Pengembangan (*Localhost*)
```bash
npm run dev
```
Buka `http://localhost:5173` di browser kamu! 🎈

---

## 🌐 Panduan Deploy ke Netlify

Project ini sudah dilengkapi konfigurasi `netlify.toml` dan `public/_redirects` untuk penanganan Single Page Application (SPA) routing.

### Cara 1: Drag & Drop (Paling Cepat)
1. Jalankan build produksi:
   ```bash
   npm run build
   ```
2. Buka [app.netlify.com/drop](https://app.netlify.com/drop).
3. Tarik folder `dist` ke browser. Website langsung live dalam beberapa detik!

### Cara 2: Sambungkan ke GitHub
1. Buka [app.netlify.com](https://app.netlify.com) ➔ **Add new site** ➔ **Import an existing project**.
2. Pilih repository GitHub ini.
3. Tambahkan Environment Variables sesuai isi file `.env`.
4. Klik **Deploy**!

---

## 📂 Struktur Direktori

```text
lovestory/
├── public/
│   ├── gifs/            # Kumpulan stiker GIF maskot Dudu & Bubu
│   └── _redirects       # Netlify SPA redirect rule
├── src/
│   ├── components/      # Komponen UI, Aceternity effects & Navbar
│   ├── firebase/        # Konfigurasi Auth & Firestore Database
│   ├── hooks/           # Custom React hooks (useAuth, dll)
│   ├── i18n/            # Lokalisasi bahasa (ID / EN)
│   ├── lib/             # Utility functions & kalkulator hari/mensiv
│   ├── pages/           # Landing, Dashboard, Edit Studio, LovePageView, Auth
│   ├── store/           # Zustand global state store
│   └── types/           # TypeScript interfaces & definitions
├── netlify.toml         # Konfigurasi automated build Netlify
├── package.json
└── README.md
```

---

## 📄 Lisensi

Project ini dilisensikan di bawah [MIT License](LICENSE) — bebas digunakan dan dikembangkan dengan cinta.

<div align="center">
  <br />
  <p>Dibuat dengan ❤️ oleh <a href="https://github.com/WiMProject"><strong>WiMProject</strong></a></p>
  <p><em>"Setiap cerita cinta itu indah, namun cerita cinta kita adalah yang terfavorit." ✨</em></p>
</div>
