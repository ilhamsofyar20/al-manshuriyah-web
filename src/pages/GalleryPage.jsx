import { useState } from 'react';
import { Calendar, Camera, Maximize2 } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import GalleryModal from '../components/GalleryModal';

export default function GalleryPage() {
  const { galleryItems } = useSchoolData();
  const [category, setCategory] = useState('Semua');
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = ['Semua', 'Yayasan', 'MI', 'MTs', 'MA'];
  const filtered =
    category === 'Semua'
      ? galleryItems
      : galleryItems.filter((item) => item.category === category);

  return (
    <div className="bg-[#FFFDF7] min-h-[75vh]">
      {/* Header */}
      <section className="bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            Dokumentasi Aktivitas
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Galeri Kegiatan Al-Manshuriyah
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Momen pembelajaran, tahfidz, praktikum sains, ekstrakurikuler, hingga prestasi siswa
            di lingkungan Yayasan, MI, MTs, dan MA.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-amber-200 hover:bg-sky-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-slate-500">
            Menampilkan {filtered.length} dokumentasi · Klik foto untuk memperbesar
          </p>
        </div>

        {/* Grid Galeri */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className="group rounded-3xl bg-white border border-amber-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-sky-300 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-16/10 bg-sky-50 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-sky-600/95 text-white text-[11px] font-bold shadow-xs">
                    {item.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/90 text-slate-800 text-[11px] font-bold">
                    {item.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 text-sky-700 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <figcaption className="p-5 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-1.5">
                  <h2 className="font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>
                <div className="pt-2 border-t border-amber-100 flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-sky-600" />
                  <span>{item.date}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Info penggantian foto */}
        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 text-xs sm:text-sm text-sky-900">
          <strong>Catatan Pengelola:</strong> Foto di atas adalah ilustrasi contoh. Untuk mengganti
          dengan dokumentasi asli sekolah, cukup simpan foto Anda ke folder{' '}
          <code>public/images/gallery/</code> dan perbarui daftar <code>galleryItems</code> di{' '}
          <code>src/data/schoolData.js</code>.
        </div>
      </div>

      <GalleryModal
        items={filtered}
        currentIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIdx) => setActiveIndex(nextIdx)}
      />
    </div>
  );
}
