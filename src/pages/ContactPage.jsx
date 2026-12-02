import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactPage() {
  const { foundationInfo, mtsUnit } = useSchoolData();

  return (
    <div className="bg-[#FFFDF7]">
      <section className="bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            Hubungi Kami
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Kontak & Lokasi {foundationInfo.name}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Silakan datang langsung untuk survei lingkungan madrasah atau hubungi kontak resmi
            Tata Usaha dan Admin PPDB kami.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Info Sekretariat & Kontak WA */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-white border border-amber-200 p-7 space-y-5">
            <h2 className="text-xl font-extrabold text-slate-900">Tata Usaha Madrasah</h2>
            <ul className="space-y-4 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <span>{foundationInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-sky-700 shrink-0" />
                <span>{foundationInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-sky-700 shrink-0" />
                <span>{foundationInfo.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-sky-700 shrink-0" />
                <span>{foundationInfo.operationalHours}</span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#FEF9EE] border border-amber-200 p-7 space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900">Kontak WhatsApp Resmi</h2>
            <div className="space-y-2.5">
              <a
                href={buildWhatsAppUrl(
                  mtsUnit.whatsappAdmin,
                  `Assalamu'alaikum ${mtsUnit.adminName}, saya ingin berkonsultasi mengenai PPDB ${mtsUnit.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white border border-amber-200 hover:border-sky-400 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded border bg-amber-100 text-amber-900 border-amber-200">
                      PPDB
                    </span>
                    <p className="font-bold text-slate-900 text-sm">{mtsUnit.adminName}</p>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pendaftaran siswa baru & informasi biaya
                  </p>
                </div>
                <MessageCircle className="w-5 h-5 text-sky-600" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  foundationInfo.whatsappCenter,
                  `Assalamu'alaikum Tata Usaha ${foundationInfo.name}, saya ingin bertanya informasi umum.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white border border-amber-200 hover:border-sky-400 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded border bg-sky-100 text-sky-800 border-sky-200">
                      TU MTs
                    </span>
                    <p className="font-bold text-slate-900 text-sm">Tata Usaha / Sekretariat</p>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Informasi umum, surat-menyurat & kunjungan
                  </p>
                </div>
                <MessageCircle className="w-5 h-5 text-sky-600" />
              </a>
            </div>
          </div>
        </div>

        {/* Peta Lokasi */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white border border-amber-200 p-4 h-full min-h-[420px] flex flex-col">
            <iframe
              title="Peta Lokasi MTs Al-Manshuriyah"
              src={foundationInfo.mapEmbedUrl}
              className="w-full flex-1 rounded-2xl border-0 min-h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <p className="text-xs text-slate-500 pt-3 px-2">
              * Peta di atas dapat diatur langsung dari Dashboard Admin di tab{' '}
              <strong>Kontak, Visi & PPDB</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
