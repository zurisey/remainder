# Product Requirements Document (PRD)

01  •  PRD.MD
Product Requirements Document (PRD)
Circle Memory Archive bertujuan menggantikan grup chat yang sering menenggelamkan foto dan video lama dengan sebuah ruang arsip privat berbasis web. Anggota grup cukup memasukkan kode undangan dan nama panggilan untuk langsung menjelajahi linimasa kenangan bersama atau mengunggah momen baru tanpa proses registrasi akun yang rumit.
1.1 Persona & Hak Akses Pengguna
Anggota Room (Teman): Masuk menggunakan Kode Room (contoh: GENG-2026) dan Nama Panggilan. Dapat melihat seluruh foto/video pada room tersebut, memfilter berdasarkan tahun, membaca caption panjang, mengunggah media baru, serta menyunting caption atau menghapus unggahan miliknya sendiri.
Admin (Pembuat Website): Masuk melalui kolom kode yang sama menggunakan Kode Rahasia Admin. Dapat mengakses Admin Panel untuk membuat room baru (misalnya untuk acara/liburan terpisah), mengubah nama atau kode akses room, serta menghapus room beserta seluruh media di dalamnya.
1.2 Alur Pengguna Utama (End-to-End User Flows)
1. Gerbang Masuk Satu Pintu (Dual-Code Gate): Pengguna membuka halaman utama (/). Sistem mengecek kode yang diketik lewat fungsi RPC Supabase. Jika cocok dengan Kode Room aktif, browser membuatkan ID perangkat unik (device_id) di localStorage lalu membuka linimasa room. Jika cocok dengan Kode Rahasia Admin, kolom Nama Panggilan dilewati dan layar langsung membuka Admin Panel.
2. Linimasa Kronologis (1 → N) & Post-Upload Jump: Seluruh memori diurutkan menaik (ASC) berdasarkan waktu pembuatan (created_at), mulai dari #1 hingga terbaru (#101). Ketika pengguna mengunggah foto/video ke-101, layar linimasa langsung mengarahkan viewport ke posisi 101 / 101 menggunakan reverse cursor query—tidak kembali ke foto #1. Indikator di sisi kanan layar juga menyediakan tombol pintas (↑ Memory #1) untuk melompat cepat ke awal arsip.
3. Filter Tahun Dinamis: Bar kapsul kaca di kiri atas menyediakan opsi All serta daftar tahun yang tersedia (2025, 2026, dst.). Memilih tahun tertentu akan memuat ulang linimasa hanya untuk tahun tersebut dengan tetap mempertahankan urutan kronologis.
4. Mode Fokus Caption Diperluas (...): Pada tampilan normal, caption dibatasi 2 baris dengan akhiran titik-titik (...). Saat pengguna mengetuk ..., latar foto/video otomatis meredup sekitar 65% sementara panel teks penuh terbuka ke atas dalam wadah kaca transparan yang dapat di-scroll. Mengetuk area gelap di mana saja di luar kotak teks akan menutup mode fokus.
5. Pemutaran Video Terkontrol: Unggahan berformat video diputar otomatis (autoplay) dalam kondisi bisu (muted) saat berada di viewport aktif, dilengkapi tombol Mute/Unmute melayang dan progress bar durasi tipis di tepi bawah layar.
6. Manajemen Riwayat Pribadi (Bottom Sheet History): Mengetuk tombol History di kanan atas memunculkan panel geser dari bawah berisi kisi (grid) 3 kolom media yang diunggah oleh device_id pengguna. Memilih salah satu thumbnail membuka kartu Sunting Unggahan untuk memperbarui teks caption atau menghapus unggahan tersebut.

