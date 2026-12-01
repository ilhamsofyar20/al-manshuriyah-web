import { useState } from 'react';
import { Calendar, Search } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import NewsModal from '../components/NewsModal';

export default function NewsPage() {
  const { newsItems } = useSchoolData();
  const [category, setCategory] = useState('Semua');
  const [query, setQuery] = useState('');
  const [activeNews, setActiveNews] = useState(null);

  const categories = ['Semua', 'Yayasan', 'MI', 'MTs', 'MA'];

  const filtered = newsItems.filter((item) => {
    const matchCategory = category === 'Semua' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  return (
    <div className="bg-[#FFFDF7] min-h-[70vh]">
      <section className="bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            Informasi Terkini
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Berita, Prestasi & Pengumuman
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Ikuti perkembangan kegiatan dari Yayasan Perguruan Al-Manshuriyah maupun masing-masing
            unit MI, MTs, dan MA.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-sky-700 text-white'
                    : 'bg-white text-slate-600 border border-amber-200 hover:bg-sky-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berita..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-amber-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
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
                className="flex flex-col justify-between rounded-3xl bg-white border border-amber-200/80 p-6 hover:shadow-lg hover:border-sky-300 transition-all cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 font-bold">
                      {item.category}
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
                <div className="pt-4 mt-5 border-t border-amber-100 text-xs font-bold text-amber-700">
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
