# Architecture & Security

05  •  ARCHITECTURE_SECURITY.MD
Arsitektur Keamanan, RPC Endpoints & Panduan Tim
Karena aplikasi tidak menggunakan tabel autentikasi bawaan Supabase (auth.users), seluruh otorisasi akses room, verifikasi kode rahasia admin, serta perlindungan edit/hapus riwayat pribadi dijalankan melalui PostgreSQL Stored Functions dengan hak akses SECURITY DEFINER.

5.1 Spesifikasi Endpoint RPC Supabase
- `verify_entry_code(p_code)`: Mencocokkan kode dengan ADMIN_MASTER_CODE atau rooms.access_code.
- `admin_upsert_room(...)`: Validasi admin code sebelum INSERT/UPDATE rooms.
- `admin_delete_room(...)`: Validasi admin code, bersihkan Storage paths, hapus room.
- `update_my_memory(...)`: Update caption jika device_id cocok.
- `delete_my_memory(...)`: Hapus memori dan kembalikan storage_path jika device_id cocok.

5.2 Contoh Implementasi SQL RPC (Dual-Code Gate & Ownership Guard)
```sql
CREATE OR REPLACE FUNCTION public.verify_entry_code(p_code TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_room RECORD;
  v_admin_code TEXT := 'ADM-GENG26#';
BEGIN
  IF TRIM(p_code) = v_admin_code THEN
    RETURN jsonb_build_object('role', 'admin');
  END IF;

  SELECT id, name, access_code, is_active
  INTO v_room
  FROM public.rooms
  WHERE UPPER(access_code) = UPPER(TRIM(p_code))
    AND is_active = TRUE
  LIMIT 1;

  IF FOUND THEN
    RETURN jsonb_build_object(
      'role', 'member',
      'room', jsonb_build_object(
        'id', v_room.id,
        'name', v_room.name,
        'access_code', v_room.access_code
      )
    );
  END IF;

  RETURN jsonb_build_object('role', 'invalid');
END;
$$;
```

5.3 Struktur Folder & File Proyek
```text
reroll/
├── docs/
│   ├── prd.md
│   ├── requirements_set.md
│   ├── erd.md
│   ├── design_system.md
│   └── architecture_security.md
├── kit/
├── public/
│   ├── icons/favicon-new.jpeg
│   └── images/
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── admin/
    │   │   ├── AdminPanel.tsx
    │   │   ├── DeleteRoomModal.tsx
    │   │   ├── RoomCard.tsx
    │   │   └── RoomFormModal.tsx
    │   ├── feed/
    │   │   ├── CameraCapture.tsx
    │   │   ├── CaptionOverlay.tsx
    │   │   ├── FeedHeader.tsx
    │   │   ├── HistorySheet.tsx
    │   │   ├── MemoryFeed.tsx
    │   │   ├── MemoryItem.tsx
    │   │   └── UploadModal.tsx
    │   ├── landing/
    │   │   ├── EntryCard.tsx
    │   │   ├── HeroSection.tsx
    │   │   ├── InfoModal.tsx
    │   │   └── PhoneMockup.tsx
    │   ├── layout/
    │   │   ├── Footer.tsx
    │   │   └── Navbar.tsx
    │   └── ui/
    │       ├── BrandLogo.tsx
    │       └── ConfirmDialog.tsx
    ├── constants/
    │   └── app.ts
    ├── hooks/
    │   ├── useDeviceIdentity.ts
    │   └── useMemories.ts
    ├── lib/
    │   ├── supabase/
    │   │   ├── client.ts
    │   │   └── rpc.ts
    │   ├── deviceIdentity.ts
    │   └── mediaCompressor.ts
    └── types/
        └── index.ts
```
