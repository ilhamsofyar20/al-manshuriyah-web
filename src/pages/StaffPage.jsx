import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Users } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import StaffDirectory from '../components/StaffDirectory';

export default function StaffPage() {
  const { foundationInfo, mtsUnit } = useSchoolData();
  const list = mtsUnit.teachers || [];

  const totalGuru = list.filter((p) => (p.category || 'Guru') !== 'Staff TU').length;
  const totalWaliKelas = list.filter((p) => Boolean((p.homeroomClass || '').trim())).length;
  const totalTu = list.filter((p) => p.category === 'Staff TU').length;

  return (
    <div className="bg-[#FFFDF7] min-h-[75vh]">
      {/* Header Banner */}
      <section className="bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            Profil Madrasah · Sumber Daya Manusia
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Guru, Wali Kelas & Staff TU
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Mengenal jajaran pimpinan, dewan guru pengajar, wali kelas, serta staf Tata Usaha
            yang siap mendampingi belajar siswa di {foundationInfo.name}.
          </p>

          {/* Ringkasan Angka */}
          <div className="pt-2 flex flex-wrap justify-center gap-3 text-xs font-bold">
            <span className="px-4 py-2 rounded-2xl bg-white border border-amber-200 text-slate-800 shadow-xs">
              {totalGuru} Pimpinan & Guru
            </span>
            <span className="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 shadow-xs">
              {totalWaliKelas} Wali Kelas
            </span>
            <span className="px-4 py-2 rounded-2xl bg-sky-50 border border-sky-200 text-sky-900 shadow-xs">
              {totalTu} Staff Tata Usaha
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <StaffDirectory
          staffList={list}
          title="Daftar Lengkap Tenaga Pendidik & Kependidikan"
          searchable
        />

        {/* Navigasi Bawah */}
        <div className="rounded-3xl bg-sky-800 text-white p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/profil"
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-100 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Profil, Visi & Misi Madrasah
          </Link>
          <Link
            to="/SPMB"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm"
          >
            Daftar SPMB Sekarang
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
