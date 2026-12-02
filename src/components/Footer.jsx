import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Lock } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const { foundationInfo, mtsUnit, ppdbInfo } = useSchoolData();

  return (
    <footer className="bg-gradient-to-b from-sky-900 to-sky-950 text-sky-100 border-t-4 border-sky-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Kolom 1: Identitas */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo-almanshuriyah.png"
                alt="Logo MTs Al-Manshuriyah"
                className="h-14 w-14 object-contain bg-white/95 rounded-2xl p-1.5 shadow-sm"
              />
              <div>
                <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                  Madrasah Tsanawiyah
                </p>
                <p className="text-lg font-extrabold text-white">Al-Manshuriyah</p>
              </div>
            </div>
            <p className="text-sm text-sky-200/90 leading-relaxed">
              {foundationInfo.tagline}. Di bawah naungan {foundationInfo.foundationName} sejak{' '}
              {foundationInfo.foundedYear}.
            </p>
          </div>

          {/* Kolom 2: Program MTs */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Program Unggulan
            </h3>
            <ul className="space-y-2.5 text-sm">
              {mtsUnit.programs.map((prog) => (
                <li key={prog.title}>
                  <Link
                    to="/program"
                    className="hover:text-amber-300 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{prog.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Tautan Cepat */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Informasi & Layanan
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/profil" className="hover:text-amber-300 transition-colors">
                  Profil, Visi & Misi Madrasah
                </Link>
              </li>
              <li>
                <Link to="/profil/guru-staff" className="hover:text-amber-300 transition-colors">
                  Guru, Wali Kelas & Staff TU
                </Link>
              </li>
              <li>
                <Link to="/ppdb" className="hover:text-amber-300 transition-colors">
                  PPDB Online {ppdbInfo.academicYear}
                </Link>
              </li>
              <li>
                <Link to="/prestasi" className="hover:text-amber-300 transition-colors">
                  Prestasi Sekolah
                </Link>
              </li>
              <li>
                <Link to="/galeri" className="hover:text-amber-300 transition-colors">
                  Galeri Kegiatan
                </Link>
              </li>
              <li>
                <Link to="/berita" className="hover:text-amber-300 transition-colors">
                  Berita & Prestasi Siswa
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-amber-300 transition-colors">
                  Hubungi Tata Usaha
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-amber-300/90 hover:text-amber-200 transition-colors font-semibold"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Dashboard Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Sekretariat & Tata Usaha
            </h3>
            <ul className="space-y-3 text-sm text-sky-200/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>{foundationInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{foundationInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{foundationInfo.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{foundationInfo.operationalHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-sky-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sky-300/80">
          <p>
            © {currentYear} {foundationInfo.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>{mtsUnit.level} · {mtsUnit.accreditation}</p>
        </div>
      </div>
    </footer>
  );
}
