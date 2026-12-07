import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  Maximize2,
  Quote,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import NewsModal from '../components/NewsModal';
import GalleryModal from '../components/GalleryModal';
import StaffAvatar from '../components/StaffAvatar';

const pillarIcons = {
  GraduationCap,
  BookOpen,
  HeartHandshake,
  Sparkles,
};

export default function HomePage() {
  const { foundationInfo, galleryItems, loading, mtsUnit, newsItems, ppdbInfo } = useSchoolData();
  const [activeNews, setActiveNews] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(null);
  const [bannerIdx, setBannerIdx] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);

  const bannerSlides =
    Array.isArray(foundationInfo.bannerSlides) && foundationInfo.bannerSlides.length > 0
      ? foundationInfo.bannerSlides
      : (galleryItems || []).filter((item) => item?.image).slice(0, 5);

  useEffect(() => {
    if (bannerSlides.length <= 1 || bannerPaused) return undefined;
    const timer = setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % bannerSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [bannerSlides.length, bannerPaused]);

  const currentSlideIdx = bannerSlides.length > 0 ? bannerIdx % bannerSlides.length : 0;

  const headmasterRecord = (mtsUnit.teachers || []).find(
    (t) => t.name === mtsUnit.headmaster.name || t.category === 'Pimpinan'
  );

  return (
    <div>
      {/* 0. AUTO-SLIDING PHOTO BANNER */}
      {loading ? (
        <section className="w-full h-[260px] sm:h-[340px] lg:h-[420px] bg-slate-200 animate-pulse border-b border-amber-200/60" />
      ) : (
        bannerSlides.length > 0 && (
        <section
          className="relative w-full h-[260px] sm:h-[340px] lg:h-[420px] overflow-hidden bg-slate-900 border-b border-amber-200/60"
          onMouseEnter={() => setBannerPaused(true)}
          onMouseLeave={() => setBannerPaused(false)}
        >
          {bannerSlides.map((slide, idx) => (
            <div
              key={slide.id || idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === currentSlideIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title || 'Banner MTs Al-Manshuriyah'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 px-5 pt-5 pb-10 sm:p-8 lg:p-10 max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5 max-w-2xl pr-2 sm:pr-0">
                  {slide.tag && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold uppercase tracking-wider">
                      {slide.tag}
                    </span>
                  )}
                  <h2 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-white drop-shadow">
                    {slide.title}
                  </h2>
                  {slide.caption && (
                    <p className="text-xs sm:text-sm text-slate-200 line-clamp-2">
                      {slide.caption}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}

          {bannerSlides.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Slide sebelumnya"
                onClick={() =>
                  setBannerIdx((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length)
                }
                className="absolute left-3 sm:left-5 top-1/3 sm:top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                aria-label="Slide berikutnya"
                onClick={() => setBannerIdx((prev) => (prev + 1) % bannerSlides.length)}
                className="absolute right-3 sm:right-5 top-1/3 sm:top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="absolute bottom-4 right-5 z-20 flex items-center gap-1.5">
                {bannerSlides.map((slide, idx) => (
                  <button
                    key={slide.id || idx}
                    type="button"
                    aria-label={`Pilih slide ${idx + 1}`}
                    onClick={() => setBannerIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === currentSlideIdx ? 'w-6 bg-amber-400' : 'w-2 bg-white/60 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </section>
        )
      )}

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-hero-warm bg-islamic-pattern border-b border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300/80 text-amber-900 text-xs sm:text-sm font-bold">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>SPMB MTs Al-Manshuriyah {ppdbInfo.academicYear} Telah Dibuka</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                {foundationInfo.tagline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {foundationInfo.subTagline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/SPMB"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5"
                >
                  Daftar SPMB Online
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/program"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-sky-50 text-sky-800 border-2 border-sky-200 font-bold text-sm sm:text-base transition-colors"
                >
                  Lihat Program & Kurikulum
                </Link>
              </div>

              {/* Quick Trust Points */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600" />
                  {mtsUnit.accreditation}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600" />
                  Kurikulum Merdeka & Kemenag
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600" />
                  Target Tahfidz 3 Juz
                </span>
              </div>
            </div>

            {/* Hero Visual Card (Ringkasan MTs Al-Manshuriyah) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-white/95 border border-amber-200/80 shadow-xl p-6 sm:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-100 pb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="/logo-almanshuriyah.png"
                      alt="Logo MTs Al-Manshuriyah"
                      className="w-14 h-14 object-contain"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                        {mtsUnit.level}
                      </p>
                      <h2 className="text-lg font-extrabold text-slate-900">{mtsUnit.name}</h2>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold shrink-0">
                    {mtsUnit.accreditation}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {mtsUnit.curriculum.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFFDF7] border border-amber-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-sky-50 border border-sky-100 p-4 flex items-center justify-between gap-3 text-xs sm:text-sm">
                  <div>
                    <p className="text-sky-900 font-bold">SPP Mulai {mtsUnit.feeSummary.spp}</p>
                    <p className="text-xs text-slate-600">Tersedia jalur beasiswa prestasi & tahfidz</p>
                  </div>
                  <Link
                    to="/SPMB"
                    className="font-bold text-amber-700 hover:text-amber-800 underline underline-offset-2 shrink-0"
                  >
                    Daftar →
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
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">{stat.value}</p>
                <p className="text-sm font-bold text-white">{stat.label}</p>
                <p className="text-xs text-sky-100/80">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROGRAM UNGGULAN & PRESTASI MTs */}
      <section className="py-16 md:py-20 bg-[#FFFDF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
              Akademik & Pembinaan
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
              Program Unggulan MTs Al-Manshuriyah
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Dirancang khusus untuk mendampingi tumbuh kembang siswa kelas 7–9 agar unggul secara
              akademik, fasih Al-Qur’an, dan berkarakter pemimpin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mtsUnit.programs.map((prog, idx) => (
              <div
                key={prog.title}
                className="rounded-3xl bg-white border border-amber-200/80 p-6 shadow-xs hover:shadow-lg hover:border-sky-300 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-flex w-10 h-10 rounded-xl bg-sky-100 text-sky-700 font-extrabold text-sm items-center justify-center">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900">{prog.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{prog.desc}</p>
                </div>
                <Link
                  to="/program"
                  className="text-xs font-bold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1"
                >
                  Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Highlight Prestasi & Ekstrakurikuler */}
          <div className="rounded-3xl bg-gradient-to-r from-sky-700 via-blue-700 to-cyan-700 text-white p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-amber-200">
                <Trophy className="w-4 h-4" />
                <span>Prestasi Terbaru Siswa MTs</span>
              </div>
              <ul className="space-y-2.5 text-sm text-sky-50">
                {mtsUnit.achievements.slice(0, 3).map((ach) => (
                  <li key={ach} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                to="/prestasi"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-sky-900 hover:bg-amber-50 font-extrabold text-sm shadow-md"
              >
                Lihat Semua Prestasi & Foto
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/program"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm"
              >
                Kurikulum, Jadwal & Ekskul
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEUNGGULAN & SAMBUTAN KEPALA MADRASAH */}
      <section className="py-16 md:py-20 bg-[#FEF9EE] border-y border-amber-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* 4 Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                  Mengapa MTs Al-Manshuriyah?
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Pendidikan Hangat yang Memadukan Iman, Sains, dan Adab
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

            {/* Headmaster Greeting Card */}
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
                    <StaffAvatar
                      name={mtsUnit.headmaster.name}
                      photo={headmasterRecord?.photo}
                      sizeClass="w-12 h-12 text-sm"
                    />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        {mtsUnit.headmaster.name}
                      </p>
                      <p className="text-xs text-slate-500">{mtsUnit.headmaster.title}</p>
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

            <Link
              to="/berita"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-800"
            >
              Semua berita & prestasi
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsItems.slice(0, 4).map((item) => (
              <article
                key={item.id}
                onClick={() => setActiveNews(item)}
                className="flex flex-col justify-between rounded-2xl bg-white border border-amber-200/80 overflow-hidden hover:shadow-lg hover:border-sky-300 transition-all cursor-pointer group"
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
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 font-bold">
                        MTs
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
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-amber-100 text-xs font-bold text-amber-700 group-hover:text-amber-800">
                  Baca selengkapnya →
                </div>
              </article>
            ))}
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
                Dokumentasi Aktivitas
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Galeri Kegiatan MTs Al-Manshuriyah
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
            {galleryItems.slice(0, 5).map((item, idx) => (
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
                      {item.tag}
                    </span>
                  </div>
                  <div className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-white/90 text-sky-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                    <p className="font-extrabold text-sm sm:text-base leading-snug">{item.title}</p>
                    <p className="text-xs text-sky-100/90 mt-1 line-clamp-1">{item.caption}</p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA BANNER SPMB */}
      <section className="py-14 bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-xs font-bold">
            <Award className="w-4 h-4" />
            <span>Gelombang 1: Potongan Uang Pengembangan 30%</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold">
            Siap Bergabung di MTs Al-Manshuriyah?
          </h2>
          <p className="text-sky-50 max-w-2xl mx-auto text-sm sm:text-base">
            Daftarkan putra-putri Anda untuk tahun ajaran {ppdbInfo.academicYear} secara praktis
            atau jadwalkan kunjungan survei madrasah bersama admin kami.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/SPMB"
              className="px-6 py-3.5 rounded-2xl bg-white text-sky-800 hover:bg-amber-50 font-extrabold text-sm sm:text-base shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Buka Formulir SPMB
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
        items={galleryItems.slice(0, 5)}
        currentIndex={activeGalleryIdx}
        onClose={() => setActiveGalleryIdx(null)}
        onNavigate={(nextIdx) => setActiveGalleryIdx(nextIdx)}
      />
    </div>
  );
}
