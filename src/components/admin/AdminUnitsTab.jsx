import { useState } from 'react';
import { Save } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

function UnitEditorForm({ unit, onSave, onNotify }) {
  const [name, setName] = useState(unit.name);
  const [accreditation, setAccreditation] = useState(unit.accreditation);
  const [tagline, setTagline] = useState(unit.tagline);
  const [shortDesc, setShortDesc] = useState(unit.shortDesc);
  const [whatsappAdmin, setWhatsappAdmin] = useState(unit.whatsappAdmin);
  const [adminName, setAdminName] = useState(unit.adminName);
  const [headmasterName, setHeadmasterName] = useState(unit.headmaster.name);
  const [headmasterGreeting, setHeadmasterGreeting] = useState(unit.headmaster.greeting);
  const [formulir, setFormulir] = useState(unit.feeSummary.formulir);
  const [spp, setSpp] = useState(unit.feeSummary.spp);
  const [feeNote, setFeeNote] = useState(unit.feeSummary.note);
  const [curriculumText, setCurriculumText] = useState(unit.curriculum.join('\n'));
  const [achievementsText, setAchievementsText] = useState(unit.achievements.join('\n'));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(unit.id, {
        name,
        accreditation,
        tagline,
        shortDesc,
        whatsappAdmin,
        adminName,
        headmaster: {
          ...unit.headmaster,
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
        achievements: achievementsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      onNotify(`Data jenjang ${unit.code} berhasil disimpan.`);
    } catch (err) {
      onNotify(err.message || `Gagal menyimpan data ${unit.code}.`, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-amber-200 p-6 space-y-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Nama Unit Resmi</label>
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
            Nomor WhatsApp Admin {unit.code} (Format 628...)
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
        <label className="block text-xs font-bold text-slate-600 mb-1">Tagline Singkat</label>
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
          <label className="block text-xs font-bold text-slate-600 mb-1">Catatan Beasiswa/Biaya</label>
          <input
            type="text"
            value={feeNote}
            onChange={(e) => setFeeNote(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        {saving ? 'Menyimpan...' : `Simpan Data ${unit.code}`}
      </button>
    </form>
  );
}

export default function AdminUnitsTab({ onNotify }) {
  const { units, saveUnit } = useSchoolData();
  const [selectedId, setSelectedId] = useState('mi');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Kelola Profil Jenjang</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Pilih unit pendidikan untuk memperbarui kepala madrasah, nomor WA admin, biaya, dan
            prestasi.
          </p>
        </div>

        <div className="flex gap-2">
          {Object.values(units).map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setSelectedId(u.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                selectedId === u.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-white border border-amber-200 text-slate-700 hover:bg-sky-50'
              }`}
            >
              {u.code}
            </button>
          ))}
        </div>
      </div>

      <UnitEditorForm
        key={selectedId}
        unit={units[selectedId]}
        onSave={saveUnit}
        onNotify={onNotify}
      />
    </div>
  );
}
