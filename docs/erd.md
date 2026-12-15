# Entity-Relationship Diagram & Database Schema

03  •  ERD.MD
Entity-Relationship Diagram & Skema Database
Database menggunakan PostgreSQL pada Supabase dengan dua tabel utama (rooms dan memories) yang terhubung melalui relasi One-to-Many (1:N) dengan aturan ON DELETE CASCADE, serta terintegrasi dengan satu bucket penyimpanan objek bernama memories-media.

3.1 Kamus Data (Data Dictionary)
Tabel / Kolom | Tipe Data | Constraint | Deskripsi Fungsi
rooms.id | UUID | PRIMARY KEY | Identifier unik untuk setiap room kenangan.
rooms.name | VARCHAR(80) | NOT NULL | Nama tampilan room (contoh: 'Circle Kita', 'Trip Bandung 2025').
rooms.access_code | VARCHAR(32) | UNIQUE, NOT NULL | Kode undangan huruf kapital untuk anggota masuk ke room.
memories.room_id | UUID | FK -> rooms(id) | Menghubungkan unggahan ke room tertentu (ON DELETE CASCADE).
memories.uploader_name | VARCHAR(40) | NOT NULL | Nama panggilan pengirim yang ditampilkan di sudut kiri bawah.
memories.device_id | VARCHAR(64) | NOT NULL | Token unik perangkat (localStorage) untuk memfilter kepemilikan di History.
memories.media_type | VARCHAR(10) | CHECK ('image','video') | Penanda jenis media untuk merender komponen foto atau player video.
memories.storage_path | TEXT | NOT NULL | Path relatif objek di bucket Storage untuk kebutuhan penghapusan file.
memories.memory_year | INTEGER | GENERATED STORED | Ekstraksi tahun otomatis (Asia/Jakarta) dari created_at untuk filter cepat.

3.2 Script Migrasi SQL & Composite Indexing (PostgreSQL)
```sql
-- 1. Tabel Rooms
CREATE TABLE public.rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(80) NOT NULL,
  access_code VARCHAR(32) UNIQUE NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabel Memories
CREATE TABLE public.memories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
  uploader_name VARCHAR(40) NOT NULL,
  device_id VARCHAR(64) NOT NULL,
  media_type VARCHAR(10) NOT NULL CHECK (media_type IN ('image', 'video')),
  storage_path TEXT NOT NULL,
  media_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration_sec INTEGER,
  caption TEXT DEFAULT '',
  memory_year INTEGER GENERATED ALWAYS AS (
    EXTRACT(YEAR FROM created_at AT TIME ZONE 'Asia/Jakarta')::INTEGER
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Indeks untuk Bidirectional Infinite Scroll, Filter Tahun, & History
CREATE INDEX idx_memories_room_chronological
  ON public.memories (room_id, created_at ASC, id ASC);

CREATE INDEX idx_memories_room_year_chronological
  ON public.memories (room_id, memory_year, created_at ASC, id ASC);

CREATE INDEX idx_memories_device_history
  ON public.memories (room_id, device_id, created_at DESC);
```

