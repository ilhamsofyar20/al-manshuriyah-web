import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  Maximize2,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import NewsModal from '../components/NewsModal';
import GalleryModal from '../components/GalleryModal';

const pillarIcons = {
  GraduationCap,
  BookOpen,
  HeartHandshake,
  Sparkles,
};

export default function HomePage() {
  const { foundationInfo, galleryItems, newsItems, units } = useSchoolData();
  const [selectedNewsCategory, setSelectedNewsCategory] = useState('Semua');
  const [activeNews, setActiveNews] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(null);

  const newsCategories = ['Semua', 'Yayasan', 'MI', 'MTs', 'MA'];
  const filteredNews =
    selectedNewsCategory === 'Semua'
      ? newsItems
      : newsItems.filter((item) => item.category === selectedNewsCategory);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-hero-warm bg-islamic-pattern border-b border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300/80 text-amber-900 text-xs sm:text-sm font-bold">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>PPDB Gelombang 1 Tahun Ajaran 2027/2028 Telah Dibuka</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                {foundationInfo.tagline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {foundationInfo.subTagline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/ppdb"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5"
                >
                  Daftar PPDB Online
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#jenjang"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-sky-50 text-sky-800 border-2 border-sky-200 font-bold text-sm sm:text-base transition-colors"
                >
                  Pilih Jenjang (MI · MTs · MA)
                </a>
              </div>

              {/* Quick Trust Points */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600" />
                  Terakreditasi A
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600" />
                  Kurikulum Merdeka & Kemenag
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600" />
                  Program Tahfidz Al-Qur’an
                </span>
              </div>
            </div>

            {/* Hero Visual Card (3-Jenjang Preview) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-white/95 border border-amber-200/80 shadow-xl p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between border-b border-amber-100 pb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="/logo-almanshuriyah.png"
                      alt="Logo Yayasan"
                      className="w-14 h-14 object-contain"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                        Satu Kampus Terpadu
                      </p>
                      <h2 className="text-lg font-extrabold text-slate-900">
                        3 Jenjang Pendidikan
                      </h2>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
                    Sejak 1998
                  </span>
                </div>

                <div className="space-y-3">
                  {Object.values(units).map((unit) => (
                    <Link
                      key={unit.id}
                      to={`/jenjang/${unit.id}`}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFFDF7] border border-amber-100 hover:border-sky-400 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-sm border ${unit.badgeClass}`}
                        >
                          {unit.code}
                        </span>
                        <div>
                          <p className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-sky-700 transition-colors">
                            {unit.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {unit.level} · {unit.accreditation}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </Link>
                  ))}
                </div>

                <div className="rounded-2xl bg-sky-50 border border-sky-100 p-3.5 flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-sky-900 font-semibold">
                    Butuh konsultasi memilih jenjang?
                  </span>
                  <Link
                    to="/ppdb"
                    className="font-bold text-amber-700 hover:text-amber-800 underline underline-offset-2"
                  >
                    Tanya Admin →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {foundationInfo.stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">
                  {stat.value}
                </p>
                <p className="text-sm font-bold text-white">{stat.label}</p>
                <p className="text-xs text-sky-100/80">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KARTU 3 JENJANG PENDIDIKAN */}
      <section id="jenjang" className="py-16 md:py-20 bg-[#FFFDF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
              Unit Pendidikan Kami
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
              Pendidikan Berkesinambungan dari Dasar hingga Menengah Atas
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Pilih jenjang pendidikan sesuai usia putra-putri Anda untuk melihat kurikulum, guru,
              ekstrakurikuler, dan rincian biaya.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {Object.values(units).map((unit) => (
              <div
                key={unit.id}
                className="flex flex-col rounded-3xl bg-white border border-amber-200/80 shadow-sm hover:shadow-xl transition-all overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${unit.gradientClass} p-6 text-white`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-extrabold tracking-wide">
                      {unit.code} · {unit.accreditation}
                    </span>
                    <span className="text-xs font-semibold text-white/90">{unit.ageRange}</span>
                  </div>
                  <h3 className="text-xl font-extrabold leading-snug">{unit.name}</h3>
                  <p className="text-xs text-white/90 mt-1 font-medium">{unit.level}</p>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <p className="text-sm font-semibold text-sky-800 italic">
                      “{unit.tagline}”
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">{unit.shortDesc}</p>
                    <ul className="space-y-2 pt-1">
                      {unit.curriculum.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                    <Link
                      to={`/jenjang/${unit.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold text-sm transition-colors"
                    >
                      Detail {unit.code}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/ppdb?unit=${unit.id}`}
                      className={`inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-sm transition-colors ${unit.buttonClass}`}
                    >
                      Daftar
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KEUNGGULAN YAYASAN & SAMBUTAN KETUA */}
      <section className="py-16 md:py-20 bg-[#FEF9EE] border-y border-amber-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* 4 Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                  Mengapa Al-Manshuriyah?
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Pendidikan Hangat yang Memadukan Iman, Ilmu, dan Adab
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {foundationInfo.pillars.map((pillar) => {
                  const Icon = pillarIcons[pillar.icon] || Sparkles;
                  return (
                    <div
                      key={pillar.title}
                      className="p-5 rounded-2xl bg-white border border-amber-200/70 shadow-xs space-y-2.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900">{pillar.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chairman Greeting Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-amber-200 p-7 shadow-md space-y-5 relative">
                <Quote className="w-10 h-10 text-amber-300" />
                <p className="text-base sm:text-lg font-bold text-sky-900 leading-relaxed">
                  “{foundationInfo.chairman.quote}”
                </p>
                <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                  {foundationInfo.chairman.message.slice(1).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="pt-4 border-t border-amber-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-sky-700 text-white flex items-center justify-center font-bold">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        {foundationInfo.chairman.name}
                      </p>
                      <p className="text-xs text-slate-500">{foundationInfo.chairman.role}</p>
                    </div>
                  </div>
                  <Link
                    to="/profil"
                    className="text-xs font-bold text-sky-700 hover:text-sky-800 shrink-0"
                  >
                    Profil Lengkap →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BERITA & AGENDA TERBARU */}
      <section className="py-16 md:py-20 bg-[#FFFDF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
                Kabar Madrasah
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Berita & Pengumuman Terbaru
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {newsCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedNewsCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    selectedNewsCategory === cat
                      ? 'bg-sky-700 text-white'
                      : 'bg-white text-slate-600 border border-amber-200 hover:bg-sky-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredNews.map((item) => (
              <article
                key={item.id}
                onClick={() => setActiveNews(item)}
                className="flex flex-col justify-between rounded-2xl bg-white border border-amber-200/80 p-5 hover:shadow-lg hover:border-sky-300 transition-all cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 font-bold">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-amber-100 text-xs font-bold text-amber-700 group-hover:text-amber-800">
                  Baca selengkapnya →
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/berita"
              className="inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:text-sky-800"
            >
              Lihat semua berita & prestasi
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5B. GALERI KEGIATAN */}
      <section className="py-16 md:py-20 bg-[#FEF9EE] border-t border-amber-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5" />
                Dokumentasi Sekolah
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Galeri Kegiatan Yayasan, MI, MTs & MA
              </h2>
            </div>
            <Link
              to="/galeri"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-800"
            >
              Buka galeri lengkap
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, idx) => (
              <figure
                key={item.id}
                onClick={() => setActiveGalleryIdx(idx)}
                className={`group rounded-3xl bg-white border border-amber-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-sky-300 transition-all cursor-pointer ${
                  idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative bg-sky-50 overflow-hidden ${
                    idx === 0 ? 'aspect-16/9 lg:aspect-21/10' : 'aspect-16/10'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-sky-600/95 text-white text-xs font-bold">
                      {item.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/90 text-slate-800 text-xs font-bold">
                      {item.tag}
                    </span>
                  </div>
                  <div className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-white/90 text-sky-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                    <p className="font-extrabold text-sm sm:text-base leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-sky-100/90 mt-1 line-clamp-1">{item.caption}</p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA BANNER PPDB */}
      <section className="py-14 bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-xs font-bold">
            <Award className="w-4 h-4" />
            <span>Gelombang 1: Potongan Uang Pengembangan 30%</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold">
            Siap Bergabung Bersama Keluarga Besar Al-Manshuriyah?
          </h2>
          <p className="text-sky-50 max-w-2xl mx-auto text-sm sm:text-base">
            Daftarkan putra-putri Anda untuk jenjang MI, MTs, maupun MA secara praktis atau
            jadwalkan kunjungan survei kampus bersama admin kami.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/ppdb"
              className="px-6 py-3.5 rounded-2xl bg-white text-sky-800 hover:bg-amber-50 font-extrabold text-sm sm:text-base shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Buka Formulir PPDB
            </Link>
            <Link
              to="/kontak"
              className="px-6 py-3.5 rounded-2xl bg-sky-900/40 hover:bg-sky-900/60 border border-white/30 text-white font-bold text-sm sm:text-base transition-colors"
            >
              Jadwalkan Kunjungan Sekolah
            </Link>
          </div>
        </div>
      </section>

      <NewsModal item={activeNews} onClose={() => setActiveNews(null)} />
      <GalleryModal
        items={galleryItems}
        currentIndex={activeGalleryIdx}
        onClose={() => setActiveGalleryIdx(null)}
        onNavigate={(nextIdx) => setActiveGalleryIdx(nextIdx)}
      />
    </div>
  );
}
