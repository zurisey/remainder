# ReMainDer

Platform arsip kenangan privat berbasis web (*Mobile-First Full-Screen Vertical Feed*) untuk lingkar pertemanan, dirancang dan dioptimalkan khusus untuk efisiensi kuota **Supabase Free Tier**.

---

## Ringkasan Proyek
**ReMainDer** menyediakan ruang berbagi foto dan video secara privat dalam satu kelompok (*room*) tanpa memerlukan proses registrasi akun tradisional. Aplikasi ini mengutamakan pengalaman antarmuka seluler layar penuh dengan linimasa kronologis serta mekanisme kompresi media di sisi klien (*client-side*) untuk menjaga performa pemuatan dan menghemat ruang penyimpanan.

---

## Fitur Utama

1. **Gerbang Masuk Tanpa Login (*Dual-Code Gate*)**
   Akses instan ke dalam ruang arsip menggunakan **Kode Room** (untuk anggota) atau **Kode Admin** (untuk pengelolaan *room*) tanpa registrasi email maupun kata sandi pengguna.
2. **Linimasa Kronologis Vertikal (`1 → N`)**
   Arsip foto dan video disusun secara berurutan berdasarkan waktu. Sesi awal dimulai dari memori pertama (`Memory #1`), sementara unggahan baru otomatis mengarahkan tampilan ke posisi terbaru (*Post-Upload Jump*).
3. **Optimasi Bandwidth & Penyimpanan**
   - **Kompresi Gambar Otomatis:** Konversi dan kompresi foto di sisi klien ke format **WebP** (resolusi maksimal `1080px`, kualitas `0.78`) sebelum diunggah.
   - **Pembatasan Durasi Video:** Validasi durasi video maksimal `20 detik` sebelum proses unggah dijalankan.
   - **Manajemen Viewport:** Menggunakan `IntersectionObserver` untuk menjeda (*auto-pause*) video di luar area pandang dan mengaktifkan suara (*auto-unmute*) hanya pada video yang sedang aktif di layar.
4. **Filter Tahun Dinamis**
   Navigasi kapsul untuk menyaring dan melompat ke arsip kenangan berdasarkan tahun tertentu.
5. **Mode Fokus Caption (`...`)**
   Tampilan perluasan teks deskripsi panjang dengan latar belakang meredup (*backdrop dimming* 65%) agar nyaman dibaca tanpa mengganggu visual utama.
6. **Riwayat Unggahan Pribadi (*Bottom Sheet History*)**
   Galeri khusus yang melacak unggahan milik pengguna berdasarkan *Device ID* lokal, dilengkapi fitur penyuntingan *caption* dan penghapusan media.
7. **Panel Administrator**
   Manajemen *room* (CRUD) yang dilindungi oleh *Stored Procedures* (RPC) PostgreSQL serta sinkronisasi penghapusan berkas fisik pada *Supabase Storage*.

---

## Tumpukan Teknologi (*Tech Stack*)

- **Framework:** Next.js 14 (App Router), React, TypeScript
- **Styling:** Tailwind CSS (Palet tema: *Ice White* `#F3F6FA`, *Midnight Navy* `#0D1117`, *Slate Blue Glass* `#18202C`, *Muted Sage Green* `#8AB8A8`)
- **Backend & Basis Data:** Supabase PostgreSQL & Supabase Storage (bucket: `memories-media`)
- **Keamanan:** PostgreSQL Stored Functions (`SECURITY DEFINER`) & validasi akses berbasis kode

---

## Prasyarat Sistem

Sebelum menjalankan proyek secara lokal, pastikan lingkungan pengembangan Anda telah memiliki:
- **Node.js** versi `18.17` atau lebih baru
- **npm** / **yarn** / **pnpm**
- Akun dan proyek aktif di **Supabase** (beserta skema tabel, fungsi RPC, dan *storage bucket* `memories-media` yang telah dikonfigurasi berdasarkan berkas `docs/erd.md` dan `docs/architecture_security.md`)

---

## Panduan Instalasi & Pengembangan Lokal

1. **Kloning Repositori dan Masuk ke Direktori Proyek**
   ```bash
   git clone <url-repositori-anda>
   cd reroll