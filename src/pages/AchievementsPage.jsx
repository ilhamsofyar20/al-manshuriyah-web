import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Calendar, Maximize2, Search, Trophy, User } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import GalleryModal from '../components/GalleryModal';

export default function AchievementsPage() {
  const { foundationInfo, mtsUnit } = useSchoolData();
  const items = mtsUnit.achievementItems || [];

  const [selectedYear, setSelectedYear] = useState('Semua');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(null);

  const years = [
    'Semua',
    ...Array.from(new Set(items.map((i) => String(i.year)).filter(Boolean))).sort((a, b) =>
      b.localeCompare(a)
    ),
  ];

  const categories = [
    'Semua',
    ...Array.from(new Set(items.map((i) => i.category).filter(Boolean))),
  ];

  const filtered = items.filter((item) => {
    const matchYear = selectedYear === 'Semua' || String(item.year) === selectedYear;
    const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.rank.toLowerCase().includes(q) ||
      item.winner.toLowerCase().includes(q) ||
      (item.description || '').toLowerCase().includes(q);
    return matchYear && matchCat && matchQuery;
  });

  const lightboxItems = filtered.map((item) => ({
    id: item.id,
    category: `${item.year} · ${item.level}`,
    tag: `${item.rank} · ${item.category}`,
    date: item.winner,
    title: `${item.rank} — ${item.title}`,
    caption: item.description,
    image: item.image,
  }));

  return (
    <div className="bg-[#FFFDF7] min-h-[75vh]">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14">
        <img
          src="/images/gallery/koleksi-piala.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            Jejak Juara & Penghargaan
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Prestasi {foundationInfo.name}
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Dokumentasi pencapaian akademik, sains, bahasa, kepramukaan, hingga olahraga
            yang diraih siswa-siswi {foundationInfo.name} dari tahun ke tahun.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Filter Bar: Tahun, Bidang & Cari */}
        <div className="rounded-3xl bg-white border border-amber-200 p-5 space-y-4 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Tahun */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
                Tahun:
              </span>
              {years.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => {
                    setSelectedYear(yr);
                    setActiveIndex(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    selectedYear === yr
                      ? 'bg-sky-600 text-white'
                      : 'bg-[#FFFDF7] text-slate-600 border border-amber-200 hover:bg-sky-50'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(null);
                }}
                placeholder="Cari lomba atau nama siswa..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* Bidang */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-amber-100">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
              Bidang:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveIndex(null);
                }}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Kartu Prestasi */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white border border-amber-200 p-12 text-center text-slate-500">
            Belum ada data prestasi yang sesuai dengan filter tersebut.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item, idx) => (
              <article
                key={item.id}
                className="group rounded-3xl bg-white border border-amber-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-sky-300 transition-all flex flex-col"
              >
                <div
                  onClick={() => setActiveIndex(idx)}
                  className="relative aspect-16/10 bg-sky-50 overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.image || '/images/gallery/ma-prestasi.jpg'}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-extrabold shadow-xs">
                      <Calendar className="w-3 h-3" />
                      {item.year}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-sky-600/95 text-white text-xs font-bold shadow-xs">
                      Tingkat {item.level}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 text-sky-700 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold">
                        <Award className="w-3 h-3" />
                        {item.rank}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 text-[11px] font-bold">
                        {item.category}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-amber-100 flex items-center gap-2 text-xs font-bold text-sky-800">
                    <User className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Peraih: {item.winner}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* CTA SPMB Jalur Prestasi */}
        <div className="rounded-3xl bg-gradient-to-r from-sky-700 via-sky-600 to-blue-700 text-white p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-extrabold">
              Punya Prestasi Akademik, Seni, atau Olahraga?
            </h3>
            <p className="text-sm text-sky-100">
              {foundationInfo.name} menyediakan jalur beasiswa khusus bagi calon siswa berprestasi.
            </p>
          </div>
          <Link
            to="/SPMB"
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm shrink-0 shadow-md"
          >
            Daftar Jalur Prestasi SPMB →
          </Link>
        </div>
      </div>

      <GalleryModal
        items={lightboxItems}
        currentIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIdx) => setActiveIndex(nextIdx)}
      />
    </div>
  );
}
