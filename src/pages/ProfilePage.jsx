import { Link } from 'react-router-dom';
import { Building2, CheckCircle2, Compass, Target, Users, ArrowRight } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';

export default function ProfilePage() {
  const { foundationInfo, units } = useSchoolData();
  return (
    <div className="bg-[#FFFDF7]">
      {/* Header Banner */}
      <section className="bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14 md:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            Tentang Kami
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            {foundationInfo.name}
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Mengabdi dalam dunia pendidikan Islam sejak tahun {foundationInfo.foundedYear}, menaungi
            jenjang MI, MTs, dan MA dalam ekosistem belajar yang hangat dan terpadu.
          </p>
        </div>
      </section>

      {/* Sambutan Ketua Yayasan */}
      <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-amber-200 p-7 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 text-center space-y-3">
            <div className="w-36 h-36 mx-auto rounded-3xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center p-3">
              <img
                src="/logo-almanshuriyah.png"
                alt="Logo Al-Manshuriyah"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900">{foundationInfo.chairman.name}</h2>
              <p className="text-xs font-semibold text-sky-700">
                {foundationInfo.chairman.role}
              </p>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
            <h3 className="text-xl font-extrabold text-sky-900">
              Sambutan Ketua Yayasan
            </h3>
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
            <h2 className="text-2xl font-extrabold text-slate-900">Visi Yayasan</h2>
            <p className="text-slate-700 leading-relaxed text-base font-medium">
              “{foundationInfo.vision}”
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-amber-200 p-7 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Misi Yayasan</h2>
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

      {/* Struktur Pengurus & Fasilitas Bersama */}
      <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Pengurus */}
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Users className="w-6 h-6 text-sky-700" />
            <h2 className="text-2xl font-extrabold text-slate-900">Pengurus Yayasan</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {foundationInfo.boardMembers.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl bg-white border border-amber-200/80 p-5 space-y-1.5 shadow-xs"
              >
                <p className="font-bold text-slate-900 text-sm">{member.name}</p>
                <p className="text-xs font-semibold text-sky-700">{member.position}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fasilitas */}
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Building2 className="w-6 h-6 text-sky-700" />
            <h2 className="text-2xl font-extrabold text-slate-900">
              Fasilitas Kampus Terpadu
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {foundationInfo.sharedFacilities.map((fac) => (
              <div
                key={fac.name}
                className="rounded-2xl bg-white border border-amber-200/80 p-5 space-y-2"
              >
                <h3 className="font-bold text-slate-900">{fac.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{fac.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shortcut ke 3 Jenjang */}
        <div className="rounded-3xl bg-sky-800 text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-xl font-extrabold">Jelajahi Detail Tiap Unit Pendidikan</h3>
            <p className="text-sm text-sky-100">
              Lihat kurikulum, jadwal harian, dan program unggulan MI, MTs, dan MA.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {Object.values(units).map((u) => (
              <Link
                key={u.id}
                to={`/jenjang/${u.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-sky-900 hover:bg-amber-50 font-bold text-sm"
              >
                {u.code}
                <ArrowRight className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
