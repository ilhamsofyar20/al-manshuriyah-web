import { Link } from 'react-router-dom';
import { Building2, CheckCircle2, Compass, Target, Users, ArrowRight } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import StaffAvatar from '../components/StaffAvatar';

export default function ProfilePage() {
  const { foundationInfo, mtsUnit } = useSchoolData();
  const headmasterRecord = (mtsUnit.teachers || []).find(
    (t) => t.name === mtsUnit.headmaster.name || t.category === 'Pimpinan'
  );

  return (
    <div className="bg-[#FFFDF7]">
      {/* Header Banner */}
      <section className="bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14 md:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            Tentang Madrasah
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            {foundationInfo.name}
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            {mtsUnit.level} di bawah naungan {foundationInfo.foundationName}, mengabdi sejak tahun{' '}
            {foundationInfo.foundedYear} dengan status {mtsUnit.accreditation}.
          </p>
        </div>
      </section>

      {/* Sambutan Kepala Madrasah */}
      <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-amber-200 p-7 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 text-center space-y-3">
            {(mtsUnit.headmaster.photo || headmasterRecord?.photo) ? (
              <div className="w-36 h-36 mx-auto">
                <StaffAvatar
                  name={mtsUnit.headmaster.name}
                  photo={mtsUnit.headmaster.photo || headmasterRecord?.photo}
                  sizeClass="w-36 h-36 text-3xl"
                />
              </div>
            ) : (
              <div className="w-36 h-36 mx-auto rounded-3xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center p-3">
                <img
                  src="/logo-almanshuriyah.png"
                  alt="Logo MTs Al-Manshuriyah"
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div>
              <h2 className="font-extrabold text-slate-900">{mtsUnit.headmaster.name}</h2>
              <p className="text-xs font-semibold text-sky-700">{mtsUnit.headmaster.title}</p>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
            <h3 className="text-xl font-extrabold text-sky-900">Sambutan Kepala Madrasah</h3>
            {foundationInfo.chairman.message.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-12 bg-[#FEF9EE] border-y border-amber-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white border border-amber-200 p-7 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Visi Madrasah</h2>
            <p className="text-slate-700 leading-relaxed text-base font-medium">
              “{foundationInfo.vision}”
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-amber-200 p-7 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Misi Madrasah</h2>
            <ul className="space-y-3">
              {foundationInfo.missions.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Fasilitas & Pintasan Guru/Staff */}
      <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Ringkasan & Link ke Halaman Guru & Staff TU */}
        <div className="rounded-3xl bg-[#FEF9EE] border border-amber-200 p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-slate-900">
                Pimpinan, Guru, Wali Kelas & Staff TU
              </h2>
              <p className="text-sm text-slate-600">
                Saat ini terdaftar {(mtsUnit.teachers || []).length} personel pendidik dan staf
                Tata Usaha yang siap mendampingi siswa di MTs Al-Manshuriyah.
              </p>
            </div>
          </div>
          <Link
            to="/profil/guru-staff"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shrink-0 shadow-xs"
          >
            Lihat Daftar Guru & Staff TU
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Fasilitas */}
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Building2 className="w-6 h-6 text-sky-700" />
            <h2 className="text-2xl font-extrabold text-slate-900">Fasilitas Madrasah</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {foundationInfo.sharedFacilities.map((fac) => (
              <div
                key={fac.name}
                className="group rounded-2xl bg-white border border-amber-200/80 overflow-hidden flex flex-col card-motion hover:shadow-lg hover:border-sky-300"
              >
                {fac.image && (
                  <img
                    src={fac.image}
                    alt={fac.name}
                    className="w-full h-40 object-cover border-b border-amber-100 transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-slate-900">{fac.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{fac.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-3xl bg-sky-800 text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-xl font-extrabold">Kenali Program & Kurikulum Kami</h3>
            <p className="text-sm text-sky-100">
              Lihat jadwal belajar harian, ekstrakurikuler, prestasi, dan estimasi biaya MTs
              Al-Manshuriyah.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/program"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-sky-900 hover:bg-amber-50 font-bold text-sm"
            >
              Akademik & Program
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/SPMB"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm"
            >
              Daftar SPMB
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
