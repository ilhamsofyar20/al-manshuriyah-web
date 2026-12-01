import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  Maximize2,
  MessageCircle,
  Sparkles,
  Trophy,
  Users,
  Wallet,
} from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import GalleryModal from '../components/GalleryModal';

export default function UnitPage() {
  const { galleryItems, units } = useSchoolData();
  const { unitId } = useParams();
  const unit = units[unitId];
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(null);

  if (!unit) {
    return <Navigate to="/jenjang/mi" replace />;
  }

  const unitGallery = galleryItems.filter(
    (item) => item.category === unit.code || item.category === 'Yayasan'
  );

  return (
    <div className="bg-[#FFFDF7]">
      {/* Unit Switcher Strip */}
      <div className="bg-[#FEF9EE] border-b border-amber-200/80 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Pindah Jenjang Pendidikan:
          </span>
          <div className="flex flex-wrap gap-2">
            {Object.values(units).map((item) => {
              const active = item.id === unit.id;
              return (
                <Link
                  key={item.id}
                  to={`/jenjang/${item.id}`}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-sky-700 text-white shadow-xs'
                      : 'bg-white text-slate-700 border border-amber-200 hover:bg-sky-50'
                  }`}
                >
                  {item.code} — {item.level.split(' ')[1] || item.level}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Unit Hero */}
      <section className={`bg-gradient-to-r ${unit.gradientClass} text-white py-14 md:py-18`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs">
                {unit.code} · {unit.accreditation}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15">
                {unit.level} ({unit.ageRange})
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              {unit.name}
            </h1>
            <p className="text-base sm:text-lg text-white/95 font-medium italic">
              “{unit.tagline}”
            </p>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">{unit.shortDesc}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to={`/ppdb?unit=${unit.id}`}
                className="px-5 py-3 rounded-xl bg-white text-sky-900 hover:bg-amber-50 font-extrabold text-sm shadow-md"
              >
                Daftar PPDB {unit.code}
              </Link>
              <a
                href={buildWhatsAppUrl(
                  unit.whatsappAdmin,
                  `Assalamu'alaikum ${unit.adminName}, saya ingin bertanya informasi mengenai ${unit.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black/20 hover:bg-black/30 border border-white/30 text-white font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat {unit.adminName}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Sambutan Kepala Madrasah & Biaya Ringkas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 rounded-3xl bg-white border border-amber-200 p-7 space-y-4 shadow-xs">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
              Sambutan Kepala Madrasah
            </span>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              “{unit.headmaster.greeting}”
            </p>
            <div className="pt-2 border-t border-amber-100">
              <p className="font-bold text-slate-900">{unit.headmaster.name}</p>
              <p className="text-xs text-sky-700 font-semibold">{unit.headmaster.title}</p>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-[#FEF9EE] border border-amber-200 p-7 space-y-4">
            <div className="flex items-center gap-2 text-amber-800 font-extrabold">
              <Wallet className="w-5 h-5" />
              <h2>Estimasi Biaya {unit.code}</h2>
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between py-2 border-b border-amber-200/60">
                <span className="text-slate-600">Formulir Pendaftaran</span>
                <span className="font-bold text-slate-900">{unit.feeSummary.formulir}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-amber-200/60">
                <span className="text-slate-600">SPP Bulanan</span>
                <span className="font-bold text-slate-900">{unit.feeSummary.spp}</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{unit.feeSummary.note}</p>
            <Link
              to={`/ppdb?unit=${unit.id}`}
              className={`block w-full text-center py-2.5 rounded-xl font-bold text-sm ${unit.buttonClass}`}
            >
              Ajukan Pendaftaran {unit.code}
            </Link>
          </div>
        </div>

        {/* Kurikulum & Program Unggulan */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white border border-amber-200 p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-6 h-6 text-sky-700" />
              <h2 className="text-xl font-extrabold text-slate-900">Kurikulum & Pembiasaan</h2>
            </div>
            <ul className="space-y-3">
              {unit.curriculum.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-amber-200 p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-amber-600" />
              <h2 className="text-xl font-extrabold text-slate-900">Program Unggulan {unit.code}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {unit.programs.map((prog) => (
                <div
                  key={prog.title}
                  className="p-4 rounded-2xl bg-[#FFFDF7] border border-amber-100 space-y-1"
                >
                  <h3 className="font-bold text-slate-900 text-sm">{prog.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{prog.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Jadwal Harian & Ekstrakurikuler */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-3xl bg-white border border-amber-200 p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Clock className="w-6 h-6 text-sky-700" />
              <h2 className="text-xl font-extrabold text-slate-900">Jadwal Kegiatan Harian</h2>
            </div>
            <div className="divide-y divide-amber-100">
              {unit.schedule.map((row) => (
                <div key={row.time} className="py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                  <span className="text-xs font-extrabold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-lg w-fit shrink-0">
                    {row.time}
                  </span>
                  <span className="text-sm text-slate-700 font-medium">{row.activity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white border border-amber-200 p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Award className="w-6 h-6 text-amber-600" />
              <h2 className="text-xl font-extrabold text-slate-900">Ekstrakurikuler</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {unit.extracurriculars.map((ekskul) => (
                <span
                  key={ekskul}
                  className="px-3.5 py-2 rounded-xl bg-[#FEF9EE] border border-amber-200 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  {ekskul}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Prestasi & Pendidik */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-sky-900 text-white p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-6 h-6 text-amber-300" />
              <h2 className="text-xl font-extrabold">Prestasi Siswa {unit.code}</h2>
            </div>
            <ul className="space-y-3">
              {unit.achievements.map((ach) => (
                <li key={ach} className="flex items-start gap-2.5 text-sm text-sky-50">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-amber-200 p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Users className="w-6 h-6 text-sky-700" />
              <h2 className="text-xl font-extrabold text-slate-900">Pimpinan & Guru {unit.code}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {unit.teachers.map((t) => (
                <div
                  key={t.name}
                  className="p-3.5 rounded-2xl bg-[#FFFDF7] border border-amber-100"
                >
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-sky-700 font-medium mt-0.5">{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Galeri Kegiatan Unit */}
        <div className="rounded-3xl bg-[#FEF9EE] border border-amber-200 p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Camera className="w-6 h-6 text-sky-700" />
              <h2 className="text-xl font-extrabold text-slate-900">
                Galeri Kegiatan {unit.code}
              </h2>
            </div>
            <Link
              to="/galeri"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-700 hover:text-sky-800"
            >
              Lihat semua galeri
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {unitGallery.map((item, idx) => (
              <figure
                key={item.id}
                onClick={() => setActiveGalleryIdx(idx)}
                className="group rounded-2xl bg-white border border-amber-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="relative aspect-16/10 bg-sky-50 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-sky-600/95 text-white text-[11px] font-bold">
                    {item.category}
                  </div>
                  <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-white/90 text-sky-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
                <figcaption className="p-4">
                  <p className="font-bold text-slate-900 text-sm leading-snug">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.date}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <GalleryModal
        items={unitGallery}
        currentIndex={activeGalleryIdx}
        onClose={() => setActiveGalleryIdx(null)}
        onNavigate={(nextIdx) => setActiveGalleryIdx(nextIdx)}
      />
    </div>
  );
}
