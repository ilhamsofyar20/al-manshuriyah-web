import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Check,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import { buildPpdbWhatsAppUrl } from '../utils/whatsapp';

export default function PpdbPage() {
  const { ppdbInfo, units, submitPpdbRegistration } = useSchoolData();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramUnit = searchParams.get('unit');
  const selectedUnit = paramUnit && units[paramUnit] ? paramUnit : 'mi';

  const [studentName, setStudentName] = useState('');
  const [originSchool, setOriginSchool] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSelectUnit = (unitId) => {
    setSearchParams({ unit: unitId }, { replace: true });
  };

  const activeUnit = units[selectedUnit];

  const previewText = [
    `Assalamu'alaikum Admin PPDB ${activeUnit.name},`,
    '',
    'Saya bermaksud mendaftarkan / menanyakan informasi PPDB Tahun Ajaran 2027/2028:',
    `• Jenjang Pilihan: ${activeUnit.code} (${activeUnit.level})`,
    `• Nama Calon Siswa: ${studentName || '[Belum diisi]'}`,
    `• Asal Sekolah: ${originSchool || '[Belum diisi]'}`,
    `• Nama Orang Tua/Wali: ${parentName || '[Belum diisi]'}`,
    `• No. HP / WhatsApp: ${parentPhone || '[Belum diisi]'}`,
    notes.trim() ? `• Catatan: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildPpdbWhatsAppUrl({
    unitId: selectedUnit,
    studentName,
    originSchool,
    parentName,
    parentPhone,
    notes,
    unitsMap: units,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitPpdbRegistration({
        unitId: selectedUnit,
        studentName,
        originSchool,
        parentName,
        parentPhone,
        notes,
      });
      setSubmittedNotice(true);
    } catch {
      // Tetap buka WhatsApp meskipun penyimpanan gagal
    } finally {
      setSubmitting(false);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not needed
    }
  };

  return (
    <div className="bg-[#FFFDF7]">
      {/* Header */}
      <section className="bg-hero-warm bg-islamic-pattern border-b border-amber-200/70 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            PPDB Tahun Ajaran {ppdbInfo.academicYear}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Penerimaan Peserta Didik Baru
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            Pendaftaran satu pintu untuk jenjang <strong>MI, MTs, dan MA</strong> Yayasan Perguruan
            Al-Manshuriyah. Isi formulir ringkas di bawah ini untuk langsung terhubung dengan Admin
            PPDB jenjang pilihan Anda.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Gelombang Pendaftaran */}
        <section>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6 text-center">
            Jadwal Gelombang Pendaftaran
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ppdbInfo.waves.map((wave, idx) => (
              <div
                key={wave.name}
                className={`rounded-3xl p-6 border ${
                  idx === 0
                    ? 'bg-sky-700 text-white border-sky-700 shadow-lg'
                    : 'bg-white text-slate-800 border-amber-200'
                }`}
              >
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${
                    idx === 0 ? 'bg-amber-400 text-slate-900' : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {wave.status}
                </span>
                <h3 className="text-lg font-extrabold">{wave.name}</h3>
                <p className={`text-sm mt-1 ${idx === 0 ? 'text-sky-100' : 'text-slate-500'}`}>
                  {wave.period}
                </p>
                <p
                  className={`text-xs font-semibold mt-4 pt-4 border-t ${
                    idx === 0
                      ? 'border-sky-600 text-amber-200'
                      : 'border-amber-100 text-sky-700'
                  }`}
                >
                  {wave.benefit}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Formulir WA & Persyaratan Per Jenjang */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form PPDB WhatsApp */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-amber-200 shadow-md p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Formulir Pendaftaran Cepat via WhatsApp
              </h2>
              <p className="text-sm text-slate-600">
                Data akan langsung diformat rapi dan dikirim ke WhatsApp{' '}
                <strong>{activeUnit.adminName}</strong>.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Pilih Jenjang */}
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">
                  1. Pilih Jenjang yang Dituju
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {Object.values(units).map((u) => {
                    const active = selectedUnit === u.id;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => handleSelectUnit(u.id)}
                        className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-sky-600 bg-sky-50/80 shadow-xs'
                            : 'border-amber-200 bg-[#FFFDF7] hover:border-sky-300'
                        }`}
                      >
                        <span className="block text-base font-extrabold text-slate-900">
                          {u.code}
                        </span>
                        <span className="block text-[11px] text-slate-600 leading-tight mt-0.5">
                          {u.level}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Nama Calon Siswa *
                  </label>
                  <input
                    id="studentName"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Contoh: Muhammad Rayyan"
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="originSchool"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Asal Sekolah *
                  </label>
                  <input
                    id="originSchool"
                    type="text"
                    required
                    value={originSchool}
                    onChange={(e) => setOriginSchool(e.target.value)}
                    placeholder={
                      selectedUnit === 'mi'
                        ? 'Contoh: TK Islam Harapan'
                        : selectedUnit === 'mts'
                          ? 'Contoh: SDN Sukamaju 01'
                          : 'Contoh: MTs Al-Manshuriyah'
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="parentName"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Nama Orang Tua / Wali *
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Contoh: Ibu Siti Aminah"
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="parentPhone"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    No. HP / WhatsApp Aktif *
                  </label>
                  <input
                    id="parentPhone"
                    type="tel"
                    required
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    placeholder="Contoh: 0812-3456-7890"
                    className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Catatan atau Pertanyaan Tambahan (Opsional)
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: Ingin menanyakan jalur beasiswa tahfidz atau jadwal survei sekolah"
                  className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                />
              </div>

              {/* Preview Pesan */}
              <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-800">
                    Pratinjau Pesan ke {activeUnit.adminName}:
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-sky-900 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Tersalin' : 'Salin Teks'}
                  </button>
                </div>
                <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {previewText}
                </pre>
              </div>

              {submittedNotice && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-900 font-medium">
                  Data pendaftaran berhasil dicatat dan WhatsApp Admin {activeUnit.code} telah
                  dibuka.
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-sky-600/25 transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                {submitting
                  ? 'Menyimpan & Membuka WhatsApp...'
                  : `Kirim Pendaftaran ke WhatsApp Admin ${activeUnit.code}`}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Syarat & Biaya Jenjang Terpilih */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-amber-200 p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-sky-700" />
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Syarat Berkas {activeUnit.code}
                  </h3>
                </div>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded border ${activeUnit.badgeClass}`}>
                  {activeUnit.code}
                </span>
              </div>

              <ul className="space-y-3">
                {ppdbInfo.requirements[selectedUnit].map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-amber-100 space-y-2 text-sm">
                <p className="font-bold text-slate-900">Ringkasan Biaya {activeUnit.code}:</p>
                <div className="flex justify-between text-slate-600">
                  <span>Formulir</span>
                  <span className="font-bold text-slate-900">{activeUnit.feeSummary.formulir}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>SPP Bulanan</span>
                  <span className="font-bold text-slate-900">{activeUnit.feeSummary.spp}</span>
                </div>
                <p className="text-xs text-sky-800 bg-sky-50 rounded-xl p-3 mt-2">
                  {activeUnit.feeSummary.note}
                </p>
              </div>
            </div>

            {/* Alur 4 Langkah */}
            <div className="rounded-3xl bg-[#FEF9EE] border border-amber-200 p-6 sm:p-7 space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900">Alur Pendaftaran</h3>
              <div className="space-y-4">
                {ppdbInfo.steps.map((s) => (
                  <div key={s.step} className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-xl bg-amber-500 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{s.title}</p>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
