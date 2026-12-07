import { useState } from 'react';
import { Calendar, Search } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import NewsModal from '../components/NewsModal';

export default function NewsPage() {
  const { newsItems } = useSchoolData();
  const [query, setQuery] = useState('');
  const [activeNews, setActiveNews] = useState(null);

  const filtered = newsItems.filter((item) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-[#FFFDF7] min-h-[70vh]">
      <section className="bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            Informasi Terkini
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Berita, Prestasi & Pengumuman MTs
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Ikuti perkembangan kegiatan akademik, kesiswaan, dan prestasi terbaru di MTs
            Al-Manshuriyah.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm font-bold text-slate-600">
            Menampilkan {filtered.length} berita & pengumuman
          </p>
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berita atau prestasi..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-amber-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Grid Berita */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white border border-amber-200 p-12 text-center text-slate-500">
            Tidak ada berita yang sesuai dengan pencarian Anda.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                onClick={() => setActiveNews(item)}
                className="flex flex-col justify-between rounded-3xl bg-white border border-amber-200/80 overflow-hidden hover:shadow-lg hover:border-sky-300 transition-all cursor-pointer group"
              >
                <div>
                  {item.image && (
                    <div className="aspect-16/10 bg-sky-50 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 font-bold">
                        MTs Al-Manshuriyah
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-4 border-t border-amber-100 text-xs font-bold text-amber-700">
                  Baca artikel lengkap →
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <NewsModal item={activeNews} onClose={() => setActiveNews(null)} />
    </div>
  );
}
