import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Building2, ChevronDown, Menu, Users, X } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';

export default function Navbar() {
  const { foundationInfo, ppdbInfo } = useSchoolData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const location = useLocation();

  const isProfileActive = location.pathname.startsWith('/profil');

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'text-sky-800 bg-sky-100/80'
        : 'text-slate-700 hover:text-sky-700 hover:bg-sky-50'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block px-3 py-2.5 rounded-xl text-sm font-semibold ${
      isActive ? 'bg-sky-100 text-sky-900' : 'text-slate-700 hover:bg-sky-50'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-amber-200/70 bg-[#FFFDF7]/95 backdrop-blur-md">
      {/* Running Text Bar */}
      <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-blue-700 text-sky-50 text-xs py-1.5 overflow-hidden">
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 font-medium">
              <span>
                ✦ Selamat Datang di Portal Resmi {foundationInfo.name} · Terakreditasi A
              </span>
              <span>
                ✦ Program Unggulan: Tahfidz Al-Qur&apos;an, Kurikulum Merdeka &amp; Kemenag, Sains &amp; Bahasa
              </span>
              <span>
                ✦ Kegiatan Siswa: Pramuka, Futsal, Paskibra, Seni Hadroh &amp; Kaligrafi
              </span>
              <Link
                to="/SPMB"
                className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2"
              >
                ✦ SPMB {ppdbInfo.academicYear} Dibuka · Daftar Sekarang →
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 group"
          >
            <img
              src="/logo-almanshuriyah.png"
              alt="Logo MTs Al-Manshuriyah"
              className="h-11 w-11 md:h-12 md:w-12 object-contain transition-transform group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block text-xs font-semibold uppercase tracking-wider text-sky-700">
                Madrasah Tsanawiyah
              </span>
              <span className="block text-base md:text-lg font-extrabold text-slate-900">
                Al-Manshuriyah
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" className={navLinkClass} end>
              Beranda
            </NavLink>

            {/* Dropdown Sub-menu Profil Madrasah */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={profileMenuOpen}
                aria-haspopup="menu"
                onClick={() => setProfileMenuOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isProfileActive
                    ? 'text-sky-800 bg-sky-100/80'
                    : 'text-slate-700 hover:text-sky-700 hover:bg-sky-50'
                }`}
              >
                Profil Madrasah
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${profileMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {profileMenuOpen && (
                <div className="absolute left-0 top-full pt-1 w-72 z-50">
                  <div className="rounded-2xl bg-white shadow-xl border border-amber-100 p-2 space-y-1">
                    <Link
                      to="/profil"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-sky-50/80 transition-colors"
                    >
                      <span className="p-2 rounded-lg bg-sky-100 text-sky-700 shrink-0">
                        <Building2 className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Profil, Visi & Misi</p>
                        <p className="text-xs text-slate-500">
                          Sambutan kepala, visi misi & fasilitas
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/profil/guru-staff"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-sky-50/80 transition-colors"
                    >
                      <span className="p-2 rounded-lg bg-amber-100 text-amber-800 shrink-0">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          Guru, Wali Kelas & Staff TU
                        </p>
                        <p className="text-xs text-slate-500">
                          Daftar pendidik, wali kelas & tata usaha
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/program" className={navLinkClass}>
              Akademik
            </NavLink>
            <NavLink to="/prestasi" className={navLinkClass}>
              Prestasi
            </NavLink>
            <NavLink to="/galeri" className={navLinkClass}>
              Galeri
            </NavLink>
            <NavLink to="/berita" className={navLinkClass}>
              Berita
            </NavLink>
            <NavLink to="/kontak" className={navLinkClass}>
              Kontak
            </NavLink>
            <NavLink to="/nilai" className={navLinkClass}>
              Portal Nilai
            </NavLink>
          </nav>

          {/* CTA + Mobile Button */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/SPMB"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold shadow-sm shadow-amber-500/25 transition-all hover:-translate-y-0.5"
            >
              SPMB Online
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-sky-50 border border-slate-200 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-amber-100 bg-[#FFFDF7] px-4 py-4 space-y-2">
          <NavLink to="/" end onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Beranda
          </NavLink>

          <div className="px-3 py-2.5 bg-sky-50/70 rounded-xl border border-sky-100 space-y-1.5">
            <button
              type="button"
              onClick={() => setMobileProfileOpen((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-sky-800 px-1 py-0.5 cursor-pointer"
            >
              <span>Profil Madrasah</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileProfileOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileProfileOpen && (
              <>
                <NavLink
                  to="/profil"
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-lg text-sm font-semibold ${
                      isActive
                        ? 'bg-sky-600 text-white'
                        : 'bg-white text-slate-800 border border-amber-100'
                    }`
                  }
                >
                  Profil, Visi & Misi
                </NavLink>
                <NavLink
                  to="/profil/guru-staff"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-lg text-sm font-semibold ${
                      isActive
                        ? 'bg-sky-600 text-white'
                        : 'bg-white text-slate-800 border border-amber-100'
                    }`
                  }
                >
                  Guru, Wali Kelas & Staff TU
                </NavLink>
              </>
            )}
          </div>

          <NavLink to="/program" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Akademik & Program
          </NavLink>
          <NavLink to="/prestasi" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Prestasi Sekolah
          </NavLink>
          <NavLink to="/galeri" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Galeri Kegiatan
          </NavLink>
          <NavLink to="/berita" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Berita & Prestasi
          </NavLink>
          <NavLink to="/kontak" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Kontak & Lokasi
          </NavLink>
          <NavLink to="/nilai" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
            Portal Nilai
          </NavLink>

          <Link
            to="/SPMB"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm"
          >
            Daftar SPMB {ppdbInfo.academicYear}
          </Link>
        </div>
      )}
    </header>
  );
}
