import { useState } from 'react';
import { Image as ImageIcon, Plus, Save, Trash2, Upload } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

export default function AdminSettingsTab({ onNotify }) {
  const {
    foundationInfo,
    mtsUnit,
    ppdbInfo,
    saveFoundationInfo,
    savePpdbInfo,
    saveUnit,
    uploadMediaFile,
  } = useSchoolData();

  const [tagline, setTagline] = useState(foundationInfo.tagline);
  const [address, setAddress] = useState(foundationInfo.address);
  const [phone, setPhone] = useState(foundationInfo.phone);
  const [email, setEmail] = useState(foundationInfo.email);
  const [whatsappCenter, setWhatsappCenter] = useState(foundationInfo.whatsappCenter);
  const [whatsappSPMB, setWhatsappSPMB] = useState(mtsUnit.whatsappAdmin);
  const [adminSPMBName, setAdminSPMBName] = useState(mtsUnit.adminName);
  const [operationalHours, setOperationalHours] = useState(foundationInfo.operationalHours);
  const [mapEmbedUrl, setMapEmbedUrl] = useState(foundationInfo.mapEmbedUrl || '');
  const [vision, setVision] = useState(foundationInfo.vision);
  const [missionsText, setMissionsText] = useState(foundationInfo.missions.join('\n'));
  const [academicYear, setAcademicYear] = useState(ppdbInfo.academicYear);
  const [waves, setWaves] = useState(ppdbInfo.waves);
  const [facilities, setFacilities] = useState(foundationInfo.sharedFacilities || []);
  const [uploadingFacIdx, setUploadingFacIdx] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleFacilityChange = (idx, field, value) => {
    setFacilities((prev) => prev.map((f, i) => (i === idx ? { ...f, [field]: value } : f)));
  };

  const handleFacilityPhotoUpload = async (idx, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFacIdx(idx);
    try {
      const publicUrl = await uploadMediaFile(file);
      handleFacilityChange(idx, 'image', publicUrl);
      onNotify('Foto fasilitas berhasil diunggah. Klik Simpan untuk menerapkan.');
    } catch (err) {
      onNotify(err.message || 'Gagal mengunggah foto fasilitas.', 'error');
    } finally {
      setUploadingFacIdx(null);
    }
  };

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
          sharedFacilities: facilities,
        }),
        saveUnit('mts', {
          whatsappAdmin: whatsappSPMB,
          adminName: adminSPMBName,
        }),
        savePpdbInfo({
          academicYear,
          waves,
        }),
      ]);
      onNotify('Kontak, nomor WhatsApp, peta, visi-misi & jadwal SPMB berhasil disimpan.');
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
              WA Admin SPMB MTs (628...)
            </label>
            <input
              type="text"
              value={whatsappSPMB}
              onChange={(e) => setWhatsappSPMB(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Nama Kontak Admin SPMB
            </label>
            <input
              type="text"
              value={adminSPMBName}
              onChange={(e) => setAdminSPMBName(e.target.value)}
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

      {/* Jadwal Gelombang SPMB */}
      <div className="rounded-2xl bg-white border border-amber-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900">Pengaturan Gelombang SPMB</h2>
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

      {/* Fasilitas Madrasah */}
      <div className="rounded-2xl bg-white border border-amber-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-extrabold text-slate-900">Fasilitas Madrasah</h3>
            <p className="text-xs text-slate-500">
              Atur nama, deskripsi, dan foto fasilitas yang tampil di halaman Profil Madrasah.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setFacilities((prev) => [...prev, { name: 'Fasilitas Baru', desc: '', image: '' }])
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Fasilitas
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {facilities.map((fac, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#FFFDF7] border border-amber-200 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={fac.name}
                  onChange={(e) => handleFacilityChange(idx, 'name', e.target.value)}
                  placeholder="Nama Fasilitas"
                  className="flex-1 px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-sm font-bold"
                />
                <button
                  type="button"
                  onClick={() => setFacilities((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                  title="Hapus fasilitas"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={fac.desc}
                onChange={(e) => handleFacilityChange(idx, 'desc', e.target.value)}
                placeholder="Deskripsi singkat fasilitas..."
                className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
              />
              <div className="flex items-center gap-3">
                {fac.image ? (
                  <img
                    src={fac.image}
                    alt={fac.name}
                    className="w-16 h-12 rounded-lg object-cover border border-amber-200 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-12 rounded-lg bg-amber-50 border border-dashed border-amber-300 flex items-center justify-center text-amber-500 shrink-0">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer">
                    <Upload className="w-3 h-3" />
                    {uploadingFacIdx === idx ? 'Mengunggah...' : fac.image ? 'Ganti Foto' : 'Upload Foto'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFacilityPhotoUpload(idx, e)}
                      className="hidden"
                      disabled={uploadingFacIdx === idx}
                    />
                  </label>
                  {fac.image && (
                    <button
                      type="button"
                      onClick={() => handleFacilityChange(idx, 'image', '')}
                      className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold cursor-pointer"
                    >
                      Hapus
                    </button>
                  )}
                </div>
              </div>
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
        {saving ? 'Menyimpan...' : 'Simpan Kontak, Visi & Jadwal SPMB'}
      </button>
    </form>
  );
}
