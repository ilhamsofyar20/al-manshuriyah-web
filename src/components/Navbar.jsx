import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, GraduationCap } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';

export default function Navbar() {
  const { foundationInfo, units } = useSchoolData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unitDropdownOpen, setUnitDropdownOpen] = useState(false);
  const location = useLocation();

  const isUnitActive = location.pathname.startsWith('/jenjang');

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'text-sky-800 bg-sky-100/80'
        : 'text-slate-700 hover:text-sky-700 hover:bg-sky-50'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-amber-200/70 bg-[#FFFDF7]/95 backdrop-blur-md">
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-blue-700 text-sky-50 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">
            Portal Resmi {foundationInfo.name} · MI · MTs · MA
          </span>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-sky-200">
              {foundationInfo.operationalHours}
            </span>
            <Link
              to="/ppdb"
              className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2"
            >
              Info PPDB 2027/2028 Dibuka →
            </Link>
          </div>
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
              alt="Logo Yayasan Perguruan Al-Manshuriyah"
              className="h-11 w-11 md:h-12 md:w-12 object-contain transition-transform group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block text-xs font-semibold uppercase tracking-wider text-sky-700">
                Yayasan Perguruan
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
            <NavLink to="/profil" className={navLinkClass}>
              Profil Yayasan
            </NavLink>

            {/* Dropdown Jenjang */}
            <div
              className="relative"
              onMouseEnter={() => setUnitDropdownOpen(true)}
              onMouseLeave={() => setUnitDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setUnitDropdownOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isUnitActive
                    ? 'text-sky-800 bg-sky-100/80'
                    : 'text-slate-700 hover:text-sky-700 hover:bg-sky-50'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Jenjang Pendidikan
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${unitDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {unitDropdownOpen && (
                <div className="absolute left-0 mt-1 w-72 rounded-2xl bg-white shadow-xl border border-amber-100 p-2 z-50">
                  {Object.values(units).map((unit) => (
                    <Link
                      key={unit.id}
                      to={`/jenjang/${unit.id}`}
                      onClick={() => setUnitDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-sky-50/80 transition-colors"
                    >
                      <span
                        className={`shrink-0 mt-0.5 px-2 py-0.5 rounded-md text-xs font-bold border ${unit.badgeClass}`}
                      >
                        {unit.code}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{unit.name}</p>
                        <p className="text-xs text-slate-500">{unit.level}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/galeri" className={navLinkClass}>
              Galeri
            </NavLink>
            <NavLink to="/berita" className={navLinkClass}>
              Berita
            </NavLink>
            <NavLink to="/kontak" className={navLinkClass}>
              Kontak
            </NavLink>
          </nav>

          {/* CTA + Mobile Button */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/ppdb"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold shadow-sm shadow-amber-500/25 transition-all hover:-translate-y-0.5"
            >
              PPDB Online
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
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive ? 'bg-sky-100 text-sky-900' : 'text-slate-700 hover:bg-sky-50'
              }`
            }
          >
            Beranda
          </NavLink>
          <NavLink
            to="/profil"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive ? 'bg-sky-100 text-sky-900' : 'text-slate-700 hover:bg-sky-50'
              }`
            }
          >
            Profil Yayasan
          </NavLink>

          <div className="px-3 py-2 bg-amber-50/70 rounded-xl border border-amber-100">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-2">
              Jenjang Pendidikan
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {Object.values(units).map((unit) => (
                <Link
                  key={unit.id}
                  to={`/jenjang/${unit.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-white border border-amber-100 hover:border-sky-300"
                >
                  <span className="text-sm font-semibold text-slate-800">{unit.name}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded border ${unit.badgeClass}`}>
                    {unit.code}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <NavLink
            to="/galeri"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive ? 'bg-sky-100 text-sky-900' : 'text-slate-700 hover:bg-sky-50'
              }`
            }
          >
            Galeri Kegiatan
          </NavLink>
          <NavLink
            to="/berita"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive ? 'bg-sky-100 text-sky-900' : 'text-slate-700 hover:bg-sky-50'
              }`
            }
          >
            Berita & Pengumuman
          </NavLink>
          <NavLink
            to="/kontak"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive ? 'bg-sky-100 text-sky-900' : 'text-slate-700 hover:bg-sky-50'
              }`
            }
          >
            Kontak & Lokasi
          </NavLink>

          <Link
            to="/ppdb"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm"
          >
            Daftar PPDB 2027/2028
          </Link>
        </div>
      )}
    </header>
  );
}
