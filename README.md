# Website MTs Al-Manshuriyah

Portal resmi **Madrasah Tsanawiyah (MTs) Al-Manshuriyah** di bawah naungan Yayasan Perguruan Al-Manshuriyah, dilengkapi SPMB Online terhubung WhatsApp, Galeri Kegiatan, Berita, dan **Dashboard Admin (`/admin`)** berbasis **Supabase**.

## Fitur Utama
- **Beranda & Profil Madrasah (`/`, `/profil`):** Identitas MTs Al-Manshuriyah, sambutan kepala madrasah, visi & misi, daftar guru, dan fasilitas madrasah.
- **Akademik & Program (`/program`):** Kurikulum Merdeka & Kemenag, program unggulan, jadwal kegiatan harian, ekstrakurikuler, prestasi siswa, dan estimasi biaya.
- **Galeri Kegiatan (`/galeri`):** Dokumentasi foto berfilter label kegiatan dengan tampilan *lightbox*.
- **SPMB Online (`/SPMB`):** Formulir pendaftaran kelas 7 yang otomatis menyusun pesan WhatsApp ke Admin SPMB MTs sekaligus mencatat pendaftar ke database Supabase.
- **Dashboard Admin (`/admin`):** Kelola pendaftar SPMB masuk, berita, upload foto galeri, akademik & biaya MTs, serta kontak WhatsApp, peta lokasi, visi-misi, dan jadwal SPMB.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Menghubungkan ke Supabase
1. Buat proyek gratis di [supabase.com](https://supabase.com).
2. Buka **SQL Editor** dan jalankan isi `supabase/schema.sql`.
3. Buat user Admin di **Authentication → Users → Add User**.
4. Salin `.env.example` menjadi `.env`, lalu isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
5. Login di `/admin`, lalu klik **"Sinkronkan Data MTs ke Supabase"** (atau **"Reset ke Konten MTs"** jika sebelumnya pernah mengisi data MI/MA).
