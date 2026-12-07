import { useState } from 'react';
import { Pencil, Plus, Search, Trash2, Trophy, Upload, X } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

const emptyForm = {
  year: String(new Date().getFullYear()),
  rank: '',
  title: '',
  level: 'Kabupaten',
  category: 'Sains & KSM',
  winner: '',
  description: '',
  image: '',
};

const levelOptions = ['Sekolah', 'Kecamatan', 'Kabupaten', 'Jabodetabek', 'Provinsi', 'Nasional'];
const categoryOptions = [
  'Sains & KSM',
  'Tahfidz & Keagamaan',
  'Bahasa',
  'Olahraga',
  'Pramuka',
  'Seni & Lainnya',
];

function generateAchievementId() {
  return `ach-${Date.now()}`;
}

export default function AdminAchievementsTab({ onNotify }) {
  const { mtsUnit, saveUnit, uploadMediaFile } = useSchoolData();
  const items = mtsUnit.achievementItems || [];

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      year: String(item.year || ''),
      rank: item.rank || '',
      title: item.title || '',
      level: item.level || 'Kabupaten',
      category: item.category || 'Sains & KSM',
      winner: item.winner || '',
      description: item.description || '',
      image: item.image || '',
    });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadMediaFile(file);
      setForm((prev) => ({ ...prev, image: publicUrl }));
      onNotify('Foto prestasi berhasil diunggah.');
    } catch (err) {
      onNotify(err.message || 'Gagal mengunggah foto prestasi.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const persistAchievements = async (nextItems) => {
    const summaryStrings = nextItems.map(
      (i) => `${i.rank} ${i.title} Tingkat ${i.level} ${i.year}`.trim()
    );
    await saveUnit('mts', {
      achievementItems: nextItems,
      achievements: summaryStrings,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanEntry = {
        id: editingId || generateAchievementId(),
        year: form.year.trim(),
        rank: form.rank.trim(),
        title: form.title.trim(),
        level: form.level,
        category: form.category,
        winner: form.winner.trim(),
        description: form.description.trim(),
        image: form.image.trim() || '/images/gallery/ma-prestasi.jpg',
      };

      const nextList = editingId
        ? items.map((item) => (item.id === editingId ? cleanEntry : item))
        : [cleanEntry, ...items];

      await persistAchievements(nextList);
      onNotify(
        editingId ? 'Data prestasi berhasil diperbarui.' : 'Prestasi baru berhasil ditambahkan.'
      );
      resetForm();
    } catch (err) {
      onNotify(err.message || 'Gagal menyimpan prestasi.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    setSaving(true);
    try {
      const nextList = items.filter((item) => item.id !== id);
      await persistAchievements(nextList);
      if (editingId === id) resetForm();
      onNotify(`Prestasi "${title}" telah dihapus.`);
    } catch (err) {
      onNotify(err.message || 'Gagal menghapus prestasi.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.winner.toLowerCase().includes(q) ||
      String(item.year).includes(q)
    );
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Form Tambah / Edit Prestasi */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-2xl bg-white border border-amber-200 p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">
            {editingId ? 'Edit Data Prestasi' : 'Tambah Prestasi Baru'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
              Batal
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Tahun *</label>
            <input
              type="text"
              required
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              placeholder="2026"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Peringkat / Gelar *</label>
            <input
              type="text"
              required
              value={form.rank}
              onChange={(e) => setForm({ ...form, rank: e.target.value })}
              placeholder="Juara 1 / Medali Perak"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">
            Nama Kejuaraan / Lomba *
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Contoh: Kompetisi Sains Madrasah (KSM) IPA"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Tingkat *</label>
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            >
              {levelOptions.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Bidang *</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            >
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">
            Nama Siswa / Tim Peraih *
          </label>
          <input
            type="text"
            required
            value={form.winner}
            onChange={(e) => setForm({ ...form, winner: e.target.value })}
            placeholder="Contoh: Naufal Hakim (Kelas 8A)"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">
            Keterangan Prestasi
          </label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Cerita singkat lomba atau pencapaiannya..."
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        {/* Upload Foto Prestasi */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-600">
            Foto Piala / Dokumentasi
          </label>
          <label className="flex flex-col items-center justify-center p-3.5 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/60 hover:bg-sky-50 cursor-pointer text-center">
            <Upload className="w-5 h-5 text-sky-600 mb-1" />
            <span className="text-xs font-bold text-sky-800">
              {uploading ? 'Mengunggah foto...' : 'Upload Foto Prestasi (JPG / PNG)'}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              disabled={uploading}
            />
          </label>
          <input
            type="text"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="Atau tempel URL foto langsung"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-xs"
          />
        </div>

        {form.image && (
          <div className="rounded-xl overflow-hidden border border-amber-200 aspect-video bg-slate-100">
            <img src={form.image} alt="Pratinjau" className="w-full h-full object-cover" />
          </div>
        )}

        <button
          type="submit"
          disabled={saving || uploading}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambahkan Prestasi'}
        </button>
      </form>

      {/* Daftar Prestasi */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900">
            Daftar Prestasi ({filtered.length})
          </h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari lomba, peraih, tahun..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-amber-200 p-8 text-center space-y-2">
            <Trophy className="w-8 h-8 text-amber-400 mx-auto" />
            <p className="text-sm text-slate-500">Belum ada data prestasi yang cocok.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={item.image || '/images/gallery/ma-prestasi.jpg'}
                    alt={item.title}
                    className="w-24 h-16 rounded-xl object-cover shrink-0 border border-amber-100"
                  />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white">
                        {item.year}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                        {item.level}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-900">
                        {item.rank}
                      </span>
                    </div>
                    <p className="font-bold text-slate-900 text-sm leading-snug">{item.title}</p>
                    <p className="text-xs text-slate-500">Peraih: {item.winner}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="p-2 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 cursor-pointer"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id, item.title)}
                    disabled={saving}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer disabled:opacity-50"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
