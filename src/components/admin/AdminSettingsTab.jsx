import { useState } from 'react';
import { Save } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

export default function AdminSettingsTab({ onNotify }) {
  const { foundationInfo, mtsUnit, ppdbInfo, saveFoundationInfo, savePpdbInfo, saveUnit } =
    useSchoolData();

  const [tagline, setTagline] = useState(foundationInfo.tagline);
  const [address, setAddress] = useState(foundationInfo.address);
  const [phone, setPhone] = useState(foundationInfo.phone);
  const [email, setEmail] = useState(foundationInfo.email);
  const [whatsappCenter, setWhatsappCenter] = useState(foundationInfo.whatsappCenter);
  const [whatsappPpdb, setWhatsappPpdb] = useState(mtsUnit.whatsappAdmin);
  const [adminPpdbName, setAdminPpdbName] = useState(mtsUnit.adminName);
  const [operationalHours, setOperationalHours] = useState(foundationInfo.operationalHours);
  const [mapEmbedUrl, setMapEmbedUrl] = useState(foundationInfo.mapEmbedUrl || '');
  const [vision, setVision] = useState(foundationInfo.vision);
  const [missionsText, setMissionsText] = useState(foundationInfo.missions.join('\n'));
  const [academicYear, setAcademicYear] = useState(ppdbInfo.academicYear);
  const [waves, setWaves] = useState(ppdbInfo.waves);
  const [saving, setSaving] = useState(false);

  const handleWaveChange = (idx, field, value) => {
    setWaves((prev) => prev.map((w, i) => (i === idx ? { ...w, [field]: value } : w)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await Promise.all([
        saveFoundationInfo({
          tagline,
          address,
          phone,
          email,
          whatsappCenter,
          operationalHours,
          mapEmbedUrl,
          vision,
          missions: missionsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
        saveUnit('mts', {
          whatsappAdmin: whatsappPpdb,
          adminName: adminPpdbName,
        }),
        savePpdbInfo({
          academicYear,
          waves,
        }),
      ]);
      onNotify('Kontak, nomor WhatsApp, peta, visi-misi & jadwal PPDB berhasil disimpan.');
    } catch (err) {
      onNotify(err.message || 'Gagal menyimpan pengaturan.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-2xl bg-white border border-amber-200 p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          Kontak Resmi, Nomor WhatsApp & Lokasi Madrasah
        </h2>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">
            Tagline Utama Beranda
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Alamat Lengkap</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Telepon Kantor</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Email Resmi</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Jam Operasional</label>
            <input
              type="text"
              value={operationalHours}
              onChange={(e) => setOperationalHours(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        {/* Semua Nomor WhatsApp di Satu Tempat */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-amber-100">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              WA Tata Usaha / Umum (628...)
            </label>
            <input
              type="text"
              value={whatsappCenter}
              onChange={(e) => setWhatsappCenter(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              WA Admin PPDB MTs (628...)
            </label>
            <input
              type="text"
              value={whatsappPpdb}
              onChange={(e) => setWhatsappPpdb(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Nama Kontak Admin PPDB
            </label>
            <input
              type="text"
              value={adminPpdbName}
              onChange={(e) => setAdminPpdbName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">
            URL Embed Google Maps (dari menu Share → Embed a map di Google Maps)
          </label>
          <input
            type="url"
            value={mapEmbedUrl}
            onChange={(e) => setMapEmbedUrl(e.target.value)}
            placeholder="https://www.google.com/maps?q=...&output=embed"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-xs"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-amber-100">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Visi Madrasah</label>
            <textarea
              rows={4}
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Misi Madrasah (1 baris = 1 poin)
            </label>
            <textarea
              rows={4}
              value={missionsText}
              onChange={(e) => setMissionsText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>
      </div>

      {/* Jadwal Gelombang PPDB */}
      <div className="rounded-2xl bg-white border border-amber-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900">Pengaturan Gelombang PPDB</h2>
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-slate-600">Tahun Ajaran:</label>
            <input
              type="text"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-32 px-3 py-1.5 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm font-bold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {waves.map((wave, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#FFFDF7] border border-amber-200 space-y-2.5">
              <input
                type="text"
                value={wave.name}
                onChange={(e) => handleWaveChange(idx, 'name', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-sm font-bold"
              />
              <input
                type="text"
                value={wave.period}
                onChange={(e) => handleWaveChange(idx, 'period', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
              />
              <input
                type="text"
                value={wave.benefit}
                onChange={(e) => handleWaveChange(idx, 'benefit', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
              />
              <select
                value={wave.status}
                onChange={(e) => handleWaveChange(idx, 'status', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs font-bold"
              >
                <option value="Sedang Dibuka">Sedang Dibuka</option>
                <option value="Segera">Segera</option>
                <option value="Menyusul">Menyusul</option>
                <option value="Ditutup">Ditutup</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
      >
        <Save className="w-4 h-4" />
        {saving ? 'Menyimpan...' : 'Simpan Kontak, Visi & Jadwal PPDB'}
      </button>
    </form>
  );
}
