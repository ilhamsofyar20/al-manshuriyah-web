# Website Yayasan Perguruan Al-Manshuriyah (MI · MTs · MA)

Portal resmi Yayasan Perguruan Al-Manshuriyah yang menaungi **Madrasah Ibtidaiyah (MI)**, **Madrasah Tsanawiyah (MTs)**, dan **Madrasah Aliyah (MA)** dilengkapi PPDB Online terhubung WhatsApp serta **Dashboard Admin (`/admin`)** berbasis **Supabase**.

## Fitur Utama
- **Beranda & Profil Yayasan:** Identitas yayasan, visi & misi, pengurus, fasilitas kampus, dan berita berfilter.
- **Halaman Khusus Jenjang (`/jenjang/mi`, `/jenjang/mts`, `/jenjang/ma`):** Kurikulum, program unggulan, jadwal harian, prestasi, guru, biaya, dan galeri unit.
- **Galeri Kegiatan (`/galeri`):** Dokumentasi foto berfilter kategori dengan tampilan *lightbox*.
- **PPDB Online (`/ppdb`):** Formulir pendaftaran cepat yang langsung menyusun pesan WhatsApp ke admin tiap jenjang sekaligus mencatat data pendaftar ke database.
- **Dashboard Admin (`/admin`):** Kelola pendaftar PPDB masuk, berita, upload foto galeri, data jenjang MI/MTs/MA, serta profil yayasan & jadwal gelombang PPDB.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Menghubungkan ke Supabase (Database & Upload Foto Online)
1. Buat proyek gratis di [supabase.com](https://supabase.com).
2. Buka **SQL Editor** di dashboard Supabase, lalu salin dan jalankan seluruh isi file `supabase/schema.sql`.
3. Buka **Authentication → Users → Add User**, buat akun email & password untuk Admin sekolah.
4. Salin `.env.example` menjadi `.env`, lalu isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (dari **Project Settings → API**).
5. Jalankan ulang `npm run dev`, buka `/admin`, login dengan akun yang dibuat di langkah 3, lalu klik tombol **"Sinkronkan Data Awal ke Supabase"** agar seluruh data awal langsung tersimpan di database.
