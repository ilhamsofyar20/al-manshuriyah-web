import { useState } from 'react';
import { Calendar, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactPage() {
  const { foundationInfo, mtsUnit } = useSchoolData();
  const [visitForm, setVisitForm] = useState({
    name: '',
    phone: '',
    date: '',
    purpose: 'Survei Lingkungan & Konsultasi SPMB',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const rawMapUrl = foundationInfo.mapEmbedUrl || '';
  const mapUrl =
    !rawMapUrl || /Jakarta,Indonesia/i.test(rawMapUrl)
      ? `https://maps.google.com/maps?q=${encodeURIComponent(
          foundationInfo.address || 'MTs Al-Manshuriyah Sukamaju Jawa Barat'
        )}&t=&z=15&ie=UTF8&iwloc=&output=embed`
      : rawMapUrl;

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    const message = [
      `Assalamu'alaikum Tata Usaha ${foundationInfo.name},`,
      `Saya ingin menjadwalkan kunjungan / mengirim pesan:`,
      `• Nama: ${visitForm.name}`,
      `• No. HP/WA: ${visitForm.phone}`,
      `• Rencana Tanggal: ${visitForm.date || 'Menyesuaikan jadwal madrasah'}`,
      `• Keperluan: ${visitForm.purpose}`,
      visitForm.notes ? `• Catatan: ${visitForm.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(buildWhatsAppUrl(foundationInfo.whatsappCenter, message), '_blank', 'noopener,noreferrer');
  };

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
            Tata Usaha dan Admin SPMB kami.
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
                  `Assalamu'alaikum ${mtsUnit.adminName}, saya ingin berkonsultasi mengenai SPMB ${mtsUnit.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white border border-amber-200 hover:border-sky-400 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded border bg-amber-100 text-amber-900 border-amber-200">
                      SPMB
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

        {/* Peta Lokasi & Form Kunjungan */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-white border border-amber-200 p-4 flex flex-col">
            <div className="relative w-full h-[360px] rounded-2xl overflow-hidden bg-slate-100">
              <iframe
                title="Peta Lokasi MTs Al-Manshuriyah"
                src={mapUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 px-2">
              <p className="text-xs text-slate-600">{foundationInfo.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  foundationInfo.address || 'MTs Al-Manshuriyah'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800"
              >
                Buka di Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <form
            onSubmit={handleVisitSubmit}
            className="rounded-3xl bg-white border border-amber-200 p-7 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-sky-700" />
              <h2 className="text-xl font-extrabold text-slate-900">
                Jadwalkan Kunjungan / Kirim Pesan
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Isi formulir singkat di bawah ini untuk menjadwalkan survei madrasah atau berkonsultasi langsung dengan Tata Usaha.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={visitForm.name}
                  onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
                  placeholder="Contoh: Ibu Siti Aminah"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={visitForm.phone}
                  onChange={(e) => setVisitForm({ ...visitForm, phone: e.target.value })}
                  placeholder="0812-xxxx-xxxx"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Rencana Tanggal Kunjungan
                </label>
                <input
                  type="date"
                  value={visitForm.date}
                  onChange={(e) => setVisitForm({ ...visitForm, date: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Keperluan
                </label>
                <select
                  value={visitForm.purpose}
                  onChange={(e) => setVisitForm({ ...visitForm, purpose: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500 bg-white"
                >
                  <option>Survei Lingkungan & Konsultasi SPMB</option>
                  <option>Informasi Program Tahfidz & Kurikulum</option>
                  <option>Keperluan Tata Usaha / Surat-Menyurat</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pesan / Pertanyaan Tambahan
              </label>
              <textarea
                rows={2}
                value={visitForm.notes}
                onChange={(e) => setVisitForm({ ...visitForm, notes: e.target.value })}
                placeholder="Tulis pertanyaan atau jam kunjungan yang diinginkan..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Kirim via WhatsApp TU
              </button>
              {submitted && (
                <span className="text-xs font-medium text-emerald-700">
                  Pesan siap dikirim melalui WhatsApp.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
