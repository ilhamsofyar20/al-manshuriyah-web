import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="bg-[#FFFDF7] min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-6 rounded-3xl bg-white border border-amber-200 p-8 sm:p-10 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
            Error 404
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan. Silakan kembali ke
            beranda atau jelajahi informasi SPMB MTs Al-Manshuriyah.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-bold transition-colors"
          >
            <Home className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <Link
            to="/SPMB"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-sm font-bold transition-colors"
          >
            Info SPMB
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
