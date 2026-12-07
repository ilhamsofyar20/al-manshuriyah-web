import { useState } from 'react';
import { Plus, Save, Trash2, Upload } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';
import StaffAvatar from '../StaffAvatar';

export default function AdminUnitsTab({ onNotify }) {
  const { mtsUnit, saveUnit, uploadMediaFile } = useSchoolData();

  const [name, setName] = useState(mtsUnit.name);
  const [accreditation, setAccreditation] = useState(mtsUnit.accreditation);
  const [tagline, setTagline] = useState(mtsUnit.tagline);
  const [shortDesc, setShortDesc] = useState(mtsUnit.shortDesc);
  const [whatsappAdmin, setWhatsappAdmin] = useState(mtsUnit.whatsappAdmin);
  const [adminName, setAdminName] = useState(mtsUnit.adminName);
  const [headmasterName, setHeadmasterName] = useState(mtsUnit.headmaster.name);
  const [headmasterGreeting, setHeadmasterGreeting] = useState(mtsUnit.headmaster.greeting);
  const [headmasterPhoto, setHeadmasterPhoto] = useState(mtsUnit.headmaster.photo || '');
  const [formulir, setFormulir] = useState(mtsUnit.feeSummary.formulir);
  const [spp, setSpp] = useState(mtsUnit.feeSummary.spp);
  const [feeNote, setFeeNote] = useState(mtsUnit.feeSummary.note);
  const [curriculumText, setCurriculumText] = useState(mtsUnit.curriculum.join('\n'));
  const [extracurricularsText, setExtracurricularsText] = useState(
    (mtsUnit.extracurriculars || []).join('\n')
  );
  const [achievementsText, setAchievementsText] = useState(mtsUnit.achievements.join('\n'));
  const [programs, setPrograms] = useState(mtsUnit.programs || []);
  const [uploadingProgIdx, setUploadingProgIdx] = useState(null);
  const [schedule, setSchedule] = useState(mtsUnit.schedule || []);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const handleHeadmasterPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const publicUrl = await uploadMediaFile(file);
      setHeadmasterPhoto(publicUrl);
      onNotify('Foto Kepala Madrasah berhasil diunggah. Klik Simpan untuk menerapkan.');
    } catch (err) {
      onNotify(err.message || 'Gagal mengunggah foto.', 'error');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveUnit('mts', {
        name,
        accreditation,
        tagline,
        shortDesc,
        whatsappAdmin,
        adminName,
        headmaster: {
          ...mtsUnit.headmaster,
          name: headmasterName,
          greeting: headmasterGreeting,
          photo: headmasterPhoto,
        },
        feeSummary: {
          formulir,
          spp,
          note: feeNote,
        },
        curriculum: curriculumText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        extracurriculars: extracurricularsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        achievements: achievementsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        programs: programs.filter((p) => p.title.trim() || p.desc.trim()),
        schedule: schedule.filter((row) => row.time.trim() || row.activity.trim()),
      });
      onNotify('Data akademik, biaya & profil MTs berhasil disimpan.');
    } catch (err) {
      onNotify(err.message || 'Gagal menyimpan data MTs.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900">
          Kelola Akademik, Kepala Madrasah & Biaya MTs
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Atur detail kurikulum, biaya SPMB, nomor WA Admin SPMB, ekstrakurikuler, dan prestasi
          siswa MTs Al-Manshuriyah.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border border-amber-200 p-6 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Nama Resmi Madrasah
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Akreditasi</label>
            <input
              type="text"
              required
              value={accreditation}
              onChange={(e) => setAccreditation(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Nomor WhatsApp Admin SPMB (Format 628...)
            </label>
            <input
              type="text"
              required
              value={whatsappAdmin}
              onChange={(e) => setWhatsappAdmin(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Nama Admin SPMB</label>
            <input
              type="text"
              required
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Motto / Tagline MTs</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Deskripsi Singkat</label>
          <textarea
            rows={2}
            value={shortDesc}
            onChange={(e) => setShortDesc(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-amber-100">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Nama Kepala Madrasah
            </label>
            <input
              type="text"
              value={headmasterName}
              onChange={(e) => setHeadmasterName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Foto Kepala Madrasah
            </label>
            <div className="flex items-center gap-3 p-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7]">
              <StaffAvatar
                name={headmasterName || 'Kepala Madrasah'}
                photo={headmasterPhoto}
                sizeClass="w-12 h-12 text-sm shrink-0"
              />
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  {uploadingPhoto ? 'Mengunggah...' : headmasterPhoto ? 'Ganti Foto' : 'Upload Foto'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleHeadmasterPhotoUpload}
                    className="hidden"
                    disabled={uploadingPhoto}
                  />
                </label>
                {headmasterPhoto && (
                  <button
                    type="button"
                    onClick={() => setHeadmasterPhoto('')}
                    className="px-2.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold cursor-pointer"
                  >
                    Hapus Foto
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Sambutan Kepala Madrasah
            </label>
            <textarea
              rows={3}
              value={headmasterGreeting}
              onChange={(e) => setHeadmasterGreeting(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-amber-100">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Biaya Formulir</label>
            <input
              type="text"
              value={formulir}
              onChange={(e) => setFormulir(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">SPP Bulanan</label>
            <input
              type="text"
              value={spp}
              onChange={(e) => setSpp(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Catatan Beasiswa/Biaya
            </label>
            <input
              type="text"
              value={feeNote}
              onChange={(e) => setFeeNote(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Poin Kurikulum (1 baris = 1 poin)
            </label>
            <textarea
              rows={4}
              value={curriculumText}
              onChange={(e) => setCurriculumText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Ekstrakurikuler (1 baris = 1 ekskul)
            </label>
            <textarea
              rows={4}
              value={extracurricularsText}
              onChange={(e) => setExtracurricularsText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Daftar Prestasi (1 baris = 1 poin)
            </label>
            <textarea
              rows={4}
              value={achievementsText}
              onChange={(e) => setAchievementsText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-amber-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-600">
                Program Unggulan MTs (Beranda)
              </label>
              <p className="text-[11px] text-slate-400">
                Ubah judul, deskripsi, dan foto 4 kartu Program Unggulan di halaman depan.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setPrograms((prev) => [...prev, { title: '', desc: '', image: '' }])
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Program
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {programs.map((prog, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-amber-200 bg-[#FFFDF7] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={prog.title}
                    onChange={(e) =>
                      setPrograms((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, title: e.target.value } : item
                        )
                      )
                    }
                    placeholder="Judul Program Unggulan"
                    className="flex-1 px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setPrograms((prev) => prev.filter((_, i) => i !== idx))}
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                    title="Hapus program"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={prog.desc}
                  onChange={(e) =>
                    setPrograms((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, desc: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Deskripsi singkat program..."
                  className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
                />
                <div className="flex items-center gap-2.5">
                  {prog.image && (
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-14 h-10 rounded-lg object-cover border border-amber-200 shrink-0"
                    />
                  )}
                  <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer">
                    <Upload className="w-3 h-3" />
                    {uploadingProgIdx === idx
                      ? 'Mengunggah...'
                      : prog.image
                        ? 'Ganti Foto'
                        : 'Upload Foto'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploadingProgIdx(idx);
                        try {
                          const publicUrl = await uploadMediaFile(file);
                          setPrograms((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, image: publicUrl } : item
                            )
                          );
                          onNotify('Foto program berhasil diunggah. Klik Simpan untuk menerapkan.');
                        } catch (err) {
                          onNotify(err.message || 'Gagal mengunggah foto.', 'error');
                        } finally {
                          setUploadingProgIdx(null);
                        }
                      }}
                      className="hidden"
                      disabled={uploadingProgIdx === idx}
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-amber-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-600">
                Jadwal Kegiatan Harian
              </label>
              <p className="text-[11px] text-slate-400">
                Tampil di halaman Program & Kurikulum (/program).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSchedule((prev) => [...prev, { time: '', activity: '' }])}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Jadwal
            </button>
          </div>
          <div className="space-y-2">
            {schedule.map((row, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={row.time}
                  onChange={(e) =>
                    setSchedule((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, time: e.target.value } : item))
                    )
                  }
                  placeholder="07:00 – 07:30"
                  className="sm:w-40 px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-xs font-bold"
                />
                <input
                  type="text"
                  value={row.activity}
                  onChange={(e) =>
                    setSchedule((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, activity: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Nama kegiatan..."
                  className="flex-1 px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-xs"
                />
                <button
                  type="button"
                  onClick={() => setSchedule((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer self-start sm:self-center"
                  title="Hapus baris"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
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
          {saving ? 'Menyimpan...' : 'Simpan Data Akademik & Biaya'}
        </button>
      </form>
    </div>
  );
}
