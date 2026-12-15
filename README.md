# ReMainDer 📸🎥

Platform arsip kenangan privat berbasis web (Mobile-First Full-Screen Vertical Feed) untuk lingkar pertemanan, dioptimalkan khusus untuk **Supabase Free Tier**.

---

## ✨ Fitur Utama
1. **Gerbang Masuk Tanpa Login (Dual-Code Gate)**: Masuk menggunakan Kode Room (anggota) atau Kode Admin (panel manajemen room) tanpa registrasi akun yang rumit.
2. **Linimasa Kronologis Vertikal (`1 → N`)**: Arsip foto dan video tersusun kronologis. Login awal dimulai dari arsip pertama (`Memory #1`), dan unggahan baru otomatis melompat ke posisi terbaru (*Post-Upload Jump*).
3. **Optimasi Bandwidth & Penyimpanan (Supabase Free Tier)**:
   - Kompresi foto otomatis di sisi klien ke format **WebP** (`1080px`, kualitas `0.78`).
   - Validasi dan pembatasan durasi video (maksimal `20 detik`).
   - Manajemen *viewport* (`IntersectionObserver`) untuk auto-pause video di luar layar guna menghemat kuota *bandwidth*.
   - Auto-unmuted saat memasuki video aktif di layar.
4. **Filter Tahun Dinamis**: Bar navigasi kapsul kaca untuk menyaring kenangan berdasarkan tahun.
5. **Mode Fokus Caption (`...`)**: Memperluas caption panjang dengan efek latar belakang meredup (*backdrop dimming 65%*).
6. **Bottom Sheet History Pribadi**: Menampilkan galeri unggahan pribadi berdasarkan *Device ID*, dengan fitur sunting caption dan hapus unggahan.
7. **Admin Panel**: CRUD Room lengkap dengan perlindungan *Stored Procedures RPC* dan pembersihan file fisik di *Supabase Storage*.

---

## 🛠️ Stack Teknologi
* **Framework**: Next.js 14 (App Router) / React / TypeScript
* **Styling**: Tailwind CSS (Ice White `#F3F6FA`, Midnight Navy `#0D1117`, Slate Blue Glass `#18202C`, Muted Sage Green `#8AB8A8`)
* **Backend & Database**: Supabase PostgreSQL & Storage (`memories-media`)
* **Keamanan**: PostgreSQL Stored Functions (`SECURITY DEFINER`)

---

## 🚀 Panduan Instalasi & Menjalankan Proyek

1. **Clone / Buka Direktori Proyek**:
   ```bash
   cd "D:\Main Folder\Visual Studio Code\zurisey\Project\reroll"
   ```

2. **Instal Dependensi**:
   ```bash
   npm install
   ```

3. **Konfigurasi Environment (`.env.local`)**:
   Buat atau sesuaikan file `.env.local` di root proyek:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key-here
   ```

4. **Jalankan Mode Pengembangan**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser Anda (disarankan mode *mobile viewport* / *Responsive Design Mode*).

---

## 🔑 Kredensial Default
* **Kode Admin**: `ADM-GENG26#`
* **Kode Room Contoh**: `GENG-2026` (Room: *Circle Kita*)

---

## 📂 Struktur Folder Proyek
```text
reroll/
├── docs/                        # Dokumentasi & Blueprint Lengkap
│   ├── prd.md                   # Product Requirements Document
│   ├── requirements_set.md      # Matriks Kebutuhan Fungsional & NFR
│   ├── erd.md                   # Skema Database & SQL Migrasi
│   ├── design_system.md         # Design Tokens & 8 Layar UI
│   └── architecture_security.md # Kontrak RPC & Keamanan Storage
├── kit/                         # Referensi & aset desain mentah
├── public/                      # Aset statis terstruktur
│   ├── icons/                   # Favicon aplikasi
│   └── images/                  # Aset gambar statis
└── src/
    ├── app/                     # App Router (layout.tsx, page.tsx, globals.css)
    ├── components/
    │   ├── admin/               # AdminPanel, RoomCard, RoomFormModal, DeleteRoomModal
    │   ├── feed/                # MemoryFeed, MemoryItem, FeedHeader, HistorySheet, UploadModal, CameraCapture, CaptionOverlay
    │   ├── landing/             # HeroSection, PhoneMockup, EntryCard, InfoModal
    │   ├── layout/              # Navbar, Footer
    │   └── ui/                  # BrandLogo, ConfirmDialog
    ├── constants/               # Konstanta & konfigurasi terpusat (app.ts)
    ├── hooks/                   # Custom React hooks (useDeviceIdentity, useMemories)
    ├── lib/                     # Utilitas & integrasi Supabase (supabase/client.ts, supabase/rpc.ts, mediaCompressor.ts, deviceIdentity.ts)
    └── types/                   # Definisi TypeScript terpusat (index.ts)
```

---

## 📄 Lisensi
Proyek ini dibuat untuk keperluan arsip kenangan privat pertemanan berdasarkan spesifikasi blueprint arsitektur v1.0.
