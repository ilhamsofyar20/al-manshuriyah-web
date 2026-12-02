import { useState } from 'react';
import { Save } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

export default function AdminUnitsTab({ onNotify }) {
  const { mtsUnit, saveUnit } = useSchoolData();

  const [name, setName] = useState(mtsUnit.name);
  const [accreditation, setAccreditation] = useState(mtsUnit.accreditation);
  const [tagline, setTagline] = useState(mtsUnit.tagline);
  const [shortDesc, setShortDesc] = useState(mtsUnit.shortDesc);
  const [whatsappAdmin, setWhatsappAdmin] = useState(mtsUnit.whatsappAdmin);
  const [adminName, setAdminName] = useState(mtsUnit.adminName);
  const [headmasterName, setHeadmasterName] = useState(mtsUnit.headmaster.name);
  const [headmasterGreeting, setHeadmasterGreeting] = useState(mtsUnit.headmaster.greeting);
  const [formulir, setFormulir] = useState(mtsUnit.feeSummary.formulir);
  const [spp, setSpp] = useState(mtsUnit.feeSummary.spp);
  const [feeNote, setFeeNote] = useState(mtsUnit.feeSummary.note);
  const [curriculumText, setCurriculumText] = useState(mtsUnit.curriculum.join('\n'));
  const [extracurricularsText, setExtracurricularsText] = useState(
    (mtsUnit.extracurriculars || []).join('\n')
  );
  const [achievementsText, setAchievementsText] = useState(mtsUnit.achievements.join('\n'));
  const [saving, setSaving] = useState(false);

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
          Atur detail kurikulum, biaya PPDB, nomor WA Admin PPDB, ekstrakurikuler, dan prestasi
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
              Nomor WhatsApp Admin PPDB (Format 628...)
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
            <label className="block text-xs font-bold text-slate-600 mb-1">Nama Admin PPDB</label>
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
              Sambutan Kepala Madrasah
            </label>
            <textarea
              rows={2}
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
