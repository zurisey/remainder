# Design System

04  •  DESIGN_SYSTEM.MD
Sistem Desain & Katalog Antarmuka High-Fidelity
Antarmuka mengusung konsep **Ice White Architectural Canvas** pada halaman utama & Admin Panel yang dipadukan dengan **Midnight Navy & Slate Blue Glass** pada tampilan mobile feed full-bleed. Perpaduan ini memberikan keterbacaan tinggi di desktop/web sekaligus fokus sinematik pada foto & video di dalam linimasa.

## 4.1 Design Tokens (Warna, Efek Kaca, Tipografi & Radius)
Token / Properti | Nilai Spesifikasi | Peran dalam Antarmuka
--bg-canvas | `#F3F6FA` (Ice White) | Latar dasar kanvas utama seluruh halaman website (Hero Section, Admin Panel) untuk tampilan terang, bersih, dan sejuk.
--text-primary | `#0D1117` (Midnight Navy) | Warna teks utama, judul, ikon aktif, serta latar dasar pada elemen tampilan gelap (layar pratinjau mockup HP & mobile feed).
--glass-surface | `#18202C` (Slate Blue Glass) | Warna permukaan kartu kaca pada feed mobile, bottom sheet History, kapsul filter, serta garis tepi halus pemisah antar-komponen.
--accent-primary | `#8AB8A8` (Muted Sage Green) | Warna aksen identitas untuk tombol utama (`Masuk`, `+`, `Kirim Kenangan`, `+ Tambah Room Baru`), tab aktif, indikator urutan, dan progress bar.
--text-secondary | `#94A3B8` (Muted Slate) | Warna subjudul, placeholder kolom input, timestamp, teks footer, serta tombol sekunder/pasif (`Simpan`, `Batal`, `Keluar`).
--danger-accent | `#F87171` (Rose Coral) | Warna peringatan khusus untuk tombol hapus memori dan dialog konfirmasi penghapusan room.
--glass-blur | `blur(18px) saturate(140%)` | Efek `backdrop-filter` standar untuk elemen kaca buram di atas media.
Font Family | Inter | Judul 20-22px Bold, Metadata 12-13px SemiBold, Caption 14px Regular (LH 1.45).
Border Radius | `24px` Card/Modal / `12px` Input / `9999px` Pill | Sudut membulat lembut dan modern.

## 4.2 Katalog Lengkap 8 Layar Antarmuka High-Fidelity
Delapan layar di bawah ini merupakan acuan visual resmi bagi tim frontend untuk mengimplementasikan seluruh state interaksi dari gerbang masuk, linimasa foto/video, mode fokus caption, bottom sheet History, modal unggah, hingga panel administrasi room.
- Layar 1 — Hero Section & Gerbang Masuk (Dual-Code Gate): Navbar kapsul melayang (`ReMainDer`, Contact, About, FAQ), pratinjau mockup HP interaktif di kiri, serta kartu `Masuk ke Room Kenangan` di kanan.
- Layar 2 — Linimasa Utama (Mode Foto): Tampilan full-bleed `#0D1117` dengan filter tahun, tombol History, metadata, caption dengan `...`, dan tombol `+`.
- Layar 3 — Mode Video & Urutan 1–101: Indikator urutan kronologis (`↑ 101 / 101`), kontrol Mute/Unmute, dan progress bar `#8AB8A8`.
- Layar 4 — Mode Fokus Caption Diperluas: Latar meredup 65% dan teks penuh terbuka dalam wadah kaca `#18202C`.
- Layar 5 — Bottom Sheet History: Panel geser bawah `#18202C` berisi grid 3 kolom unggahan pribadi, kartu Sunting Unggahan, dan konfirmasi hapus Rose Coral (`#F87171`).
- Layar 6 — Modal Unggah & Pratinjau (+): Pratinjau kompresi WebP/Video, input caption, info urutan berikutnya, dan CTA `Kirim Kenangan`.
- Layar 7 — Admin Panel Kelola Room: Halaman terang `#F3F6FA` dengan tombol `+ Tambah Room Baru` serta aksi Edit dan Hapus.
- Layar 8 — Modal Buat / Edit & Konfirmasi Hapus Room (Admin): Dialog pembuatan/edit room dan konfirmasi penghapusan room dengan peringatan Rose Coral (`#F87171`).
