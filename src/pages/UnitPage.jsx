import { useState } from 'react';
import { Link } from 'react-router-dom';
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
  Wallet,
} from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import GalleryModal from '../components/GalleryModal';
import StaffDirectory from '../components/StaffDirectory';

export default function UnitPage() {
  const { mtsUnit } = useSchoolData();
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(null);

  return (
    <div className="bg-[#FFFDF7]">
      {/* Hero Akademik MTs */}
      <section className={`relative overflow-hidden bg-gradient-to-r ${mtsUnit.gradientClass} text-white py-14 md:py-18`}>
        <img
          src="/images/gallery/kampus-almanshuriyah.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs">
                {mtsUnit.code} · {mtsUnit.accreditation}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15">
                {mtsUnit.level} ({mtsUnit.ageRange})
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
              Akademik &amp; Program <span className="whitespace-nowrap">{mtsUnit.name}</span>
            </h1>
            <p className="text-base sm:text-lg text-white/95 font-medium italic">
              “{mtsUnit.tagline}”
            </p>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {mtsUnit.shortDesc}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/SPMB"
                className="px-5 py-3 rounded-xl bg-white text-sky-900 hover:bg-amber-50 font-extrabold text-sm shadow-md"
              >
                Daftar SPMB Sekarang
              </Link>
              <a
                href={buildWhatsAppUrl(
                  mtsUnit.whatsappAdmin,
                  `Assalamu'alaikum ${mtsUnit.adminName}, saya ingin bertanya informasi akademik dan pendaftaran ${mtsUnit.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black/20 hover:bg-black/30 border border-white/30 text-white font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat {mtsUnit.adminName}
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
              “{mtsUnit.headmaster.greeting}”
            </p>
            <div className="pt-2 border-t border-amber-100">
              <p className="font-bold text-slate-900">{mtsUnit.headmaster.name}</p>
              <p className="text-xs text-sky-700 font-semibold">{mtsUnit.headmaster.title}</p>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-[#FEF9EE] border border-amber-200 p-7 space-y-4">
            <div className="flex items-center gap-2 text-amber-800 font-extrabold">
              <Wallet className="w-5 h-5" />
              <h2>Estimasi Biaya Pendidikan</h2>
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between py-2 border-b border-amber-200/60">
                <span className="text-slate-600">Formulir Pendaftaran</span>
                <span className="font-bold text-slate-900">{mtsUnit.feeSummary.formulir}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-amber-200/60">
                <span className="text-slate-600">SPP Bulanan</span>
                <span className="font-bold text-slate-900">{mtsUnit.feeSummary.spp}</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{mtsUnit.feeSummary.note}</p>
            <Link
              to="/SPMB"
              className="block w-full text-center py-2.5 rounded-xl font-bold text-sm bg-sky-600 hover:bg-sky-700 text-white"
            >
              Ajukan Pendaftaran SPMB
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
              {mtsUnit.curriculum.map((c) => (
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
              <h2 className="text-xl font-extrabold text-slate-900">Program Unggulan</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mtsUnit.programs.map((prog) => (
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
              {mtsUnit.schedule.map((row) => (
                <div
                  key={row.time}
                  className="py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
                >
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
              {mtsUnit.extracurriculars.map((ekskul) => (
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

        {/* Jadwal Seragam Sekolah (Senin – Sabtu) */}
        <div className="rounded-3xl bg-white border border-amber-200 p-7 space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-slate-900">
              Jadwal Seragam Sekolah (Senin – Sabtu)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Ketentuan pemakaian seragam harian siswa-siswi MTs Al-Manshuriyah.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                day: 'Senin',
                name: 'Seragam Putih – Putih',
                desc: 'Kemeja putih, celana/rok putih, berdasi, dan memakai topi upacara.',
                image: '/images/uniforms/seragam-putih-biru.jpg',
              },
              {
                day: 'Selasa – Rabu',
                name: 'Seragam Putih – Biru',
                desc: 'Kemeja putih, celana/rok biru tua, dan memakai dasi lengkap.',
                image: '/images/uniforms/seragam-putih-biru.jpg',
              },
              {
                day: 'Kamis',
                name: 'Seragam Putih – Kotak-Kotak',
                desc: 'Kemeja putih dipadukan dengan celana/rok motif kotak-kotak khas MTs.',
                image: '/images/uniforms/seragam-batik.jpg',
              },
              {
                day: 'Jumat – Sabtu',
                name: 'Seragam Pramuka',
                desc: 'Seragam Pramuka Penggalang lengkap dengan hasduk merah putih.',
                image: '/images/uniforms/seragam-pramuka.jpg',
              },
            ].map((u) => (
              <div
                key={u.day}
                className="group rounded-2xl bg-[#FFFDF7] border border-amber-200 overflow-hidden flex flex-col card-motion hover:shadow-lg hover:border-sky-300"
              >
                <div className="h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={u.image}
                    alt={`${u.day} - ${u.name}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-bold">
                    {u.day}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm">{u.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{u.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
