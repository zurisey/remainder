# Requirements Set

02  •  REQUIREMENTS_SET.MD
Spesifikasi Kebutuhan Fungsional & Non-Fungsional
2.1 Matriks Kebutuhan Fungsional (Functional Requirements)
ID | Modul | Deskripsi Kebutuhan | Kriteria Penerimaan (Acceptance Criteria)
FR-01 | Dual-Code Entry | Satu pintu masuk tanpa signup/login yang membedakan anggota room dan admin. | Input Kode Room mengarahkan ke feed room; input Kode Admin membuka Admin Panel tanpa perlu halaman URL terpisah.
FR-02 | Admin Room CRUD | Admin dapat menambah, mengubah, dan menghapus room kenangan. | Default tersedia 1 room utama; admin dapat membuat room baru dengan kode kustom/acak serta menghapus room secara bersih.
FR-03 | Urutan Kronologis | Linimasa tersusun urut 1 → N dan langsung menampilkan unggahan terbaru setelah upload. | Query diurutkan ASC berdasarkan created_at; setelah upload ke-101 selesai, layar aktif berada pada indeks 101 / 101.
FR-04 | Filter Tahun | Penyaringan memori berdasarkan tahun pembuatan media. | Tab 'All' menampilkan semua tahun; tab tahun spesifik (2025/2026) memfilter data berdasarkan kolom memory_year.
FR-05 | Caption Focus Mode | Ekspansi caption panjang dan penutupan cepat dengan sentuhan di luar teks. | Mengetuk '...' meredupkan latar 65% dan menampilkan teks penuh; tap pada backdrop menutup overlay.
FR-06 | Kontrol Video | Pemutaran video hemat kuota dengan kontrol suara dan indikator durasi. | Video autoplay dalam mode muted, memiliki tombol Mute/Unmute, dan progress bar di bagian bawah layar.
FR-07 | History Bottom Sheet | Panel riwayat khusus unggahan milik pengirim berdasarkan device_id. | Hanya menampilkan unggahan dari device_id yang sama; mendukung edit caption realtime dan hapus item.
FR-08 | Infinite Scroll | Pemuatan bertahap (pagination) dua arah dengan indikator loading skeleton. | Fetch dilakukan per 6 item dengan animasi shimmer skeleton tanpa memuat seluruh tabel sekaligus.

2.2 Strategi Optimasi Supabase Free Tier (Non-Functional Requirements)
ID | Aspek Teknis | Target Batasan | Implementasi Teknis Wajib
NFR-01 | Kompresi Foto Klien | 150 KB – 300 KB / foto | Konversi gambar ke WebP (fallback JPEG) di browser sebelum upload menggunakan canvas / browser-image-compression (max width/height 1080px, quality 0.78).
NFR-02 | Batasan & Kompresi Video | Maks. 20 detik, <= 4 MB | Validasi durasi video di sisi klien (< 20s) dan batasi ukuran file agar 1 GB Supabase Storage sanggup menampung >1.500 foto atau ratusan campuran foto & video.
NFR-03 | Bidirectional Cursor | 6 item per batch fetch | Gunakan cursor (created_at, id). Saat baru masuk atau selesai upload #101, jalankan query DESC LIMIT 6 untuk merender #96–#101 terlebih dahulu, lalu fetch ke atas saat user scroll.
NFR-04 | Bandwidth Guard | Preload window <= 2 item | Hanya render source video aktif (index) dan 1 item berikutnya (index + 1). Video di luar layar otomatis di-pause agar kuota 5 GB bandwidth/bulan tetap aman.
NFR-05 | Storage Hygiene | Zero orphan files | Setiap aksi hapus memori di History maupun hapus room di Admin Panel wajib menghapus file fisik di bucket Supabase Storage secara bersamaan.

