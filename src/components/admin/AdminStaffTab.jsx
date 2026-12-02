import { useState } from 'react';
import { GraduationCap, Pencil, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';
import StaffAvatar from '../StaffAvatar';

const emptyForm = {
  name: '',
  category: 'Guru',
  role: '',
  homeroomClass: '',
  photo: '',
};

const quickClasses = [
  'Wali Kelas 7A',
  'Wali Kelas 7B',
  'Wali Kelas 8A',
  'Wali Kelas 8B',
  'Wali Kelas 9A',
  'Wali Kelas 9B',
];

const categoryBadge = {
  Pimpinan: 'bg-indigo-100 text-indigo-800',
  Guru: 'bg-sky-100 text-sky-800',
  'Staff TU': 'bg-slate-100 text-slate-700',
};

function generateStaffId() {
  return `st-${Date.now()}`;
}

export default function AdminStaffTab({ onNotify }) {
  const { mtsUnit, saveUnit, uploadMediaFile } = useSchoolData();

  const staffList = (mtsUnit.teachers || []).map((t, idx) => ({
    id: t.id || `st-legacy-${idx}`,
    name: t.name || '',
    category: t.category || 'Guru',
    role: t.role || '',
    homeroomClass: t.homeroomClass || '',
    photo: t.photo || '',
  }));

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('Semua');
  const [query, setQuery] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const startEdit = (person) => {
    setEditingId(person.id);
    setForm({
      name: person.name,
      category: person.category,
      role: person.role,
      homeroomClass: person.homeroomClass,
      photo: person.photo || '',
    });
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadMediaFile(file);
      setForm((prev) => ({ ...prev, photo: publicUrl }));
      onNotify('Foto profil berhasil diunggah. Klik Simpan untuk menerapkan.');
    } catch (err) {
      onNotify(err.message || 'Gagal mengunggah foto.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanEntry = {
        id: editingId || generateStaffId(),
        name: form.name.trim(),
        category: form.category,
        role: form.role.trim(),
        homeroomClass: form.homeroomClass.trim(),
        photo: form.photo.trim(),
      };

      const nextList = editingId
        ? staffList.map((item) => (item.id === editingId ? cleanEntry : item))
        : [...staffList, cleanEntry];

      await saveUnit('mts', { teachers: nextList });
      onNotify(
        editingId
          ? 'Data & foto guru/staff berhasil diperbarui.'
          : 'Guru/staff baru berhasil ditambahkan.'
      );
      resetForm();
    } catch (err) {
      onNotify(err.message || 'Gagal menyimpan data guru/staff.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, personName) => {
    setSaving(true);
    try {
      const nextList = staffList.filter((item) => item.id !== id);
      await saveUnit('mts', { teachers: nextList });
      if (editingId === id) resetForm();
      onNotify(`Data "${personName}" telah dihapus.`);
    } catch (err) {
      onNotify(err.message || 'Gagal menghapus data.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const filtered = staffList.filter((item) => {
    const matchFilter =
      filter === 'Semua'
        ? true
        : filter === 'Wali Kelas'
          ? Boolean(item.homeroomClass)
          : item.category === filter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.role.toLowerCase().includes(q) ||
      item.homeroomClass.toLowerCase().includes(q);
    return matchFilter && matchQuery;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Form Tambah / Edit */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-2xl bg-white border border-amber-200 p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">
            {editingId ? 'Edit Data & Foto' : 'Tambah Guru / Staff TU'}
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

        {/* Pratinjau & Upload Foto */}
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#FFFDF7] border border-amber-200/80">
          <StaffAvatar
            name={form.name || 'MTs'}
            photo={form.photo}
            sizeClass="w-16 h-16 text-lg"
          />
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                {uploading ? 'Mengunggah...' : form.photo ? 'Ganti Foto' : 'Upload Foto'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
              {form.photo && (
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, photo: '' }))}
                  className="px-2.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold cursor-pointer"
                >
                  Hapus Foto
                </button>
              )}
            </div>
            <input
              type="text"
              value={form.photo}
              onChange={(e) => setForm({ ...form, photo: e.target.value })}
              placeholder="Atau tempel URL foto langsung"
              className="w-full px-3 py-1 rounded-lg border border-amber-200 bg-white text-[11px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">
            Nama Lengkap & Gelar *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Contoh: Ahmad Fauzi, S.Pd."
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Kategori *</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm font-semibold"
          >
            <option value="Pimpinan">Pimpinan Madrasah</option>
            <option value="Guru">Guru Mata Pelajaran</option>
            <option value="Staff TU">Staff Tata Usaha (TU)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">
            Jabatan / Mata Pelajaran *
          </label>
          <input
            type="text"
            required
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="Contoh: Guru Matematika / Staf Administrasi TU"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-600">
            Tugas Wali Kelas (Kosongkan jika bukan wali kelas)
          </label>
          <input
            type="text"
            value={form.homeroomClass}
            onChange={(e) => setForm({ ...form, homeroomClass: e.target.value })}
            placeholder="Contoh: Wali Kelas 7A"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setForm({ ...form, homeroomClass: '' })}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                !form.homeroomClass
                  ? 'bg-slate-700 text-white border-slate-700'
                  : 'bg-white text-slate-600 border-amber-200 hover:bg-slate-50'
              }`}
            >
              Bukan Wali Kelas
            </button>
            {quickClasses.map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setForm({ ...form, homeroomClass: cls })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                  form.homeroomClass === cls
                    ? 'bg-amber-500 text-white border-amber-500'
                    : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                }`}
              >
                {cls.replace('Wali Kelas ', '')}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving || uploading}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambahkan ke Daftar'}
        </button>
      </form>

      {/* Daftar Guru & Staff TU */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900">
            Daftar Guru & Staff TU ({filtered.length})
          </h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, mapel, kelas..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {['Semua', 'Pimpinan', 'Guru', 'Wali Kelas', 'Staff TU'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                filter === tab
                  ? 'bg-sky-600 text-white'
                  : 'bg-white border border-amber-200 text-slate-600 hover:bg-sky-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-amber-200 p-8 text-center text-sm text-slate-500">
            Tidak ada data guru atau staff TU yang cocok.
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((person) => (
              <div
                key={person.id}
                className="rounded-2xl bg-white border border-amber-200 p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <StaffAvatar
                    name={person.name}
                    photo={person.photo}
                    sizeClass="w-12 h-12 text-sm"
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          categoryBadge[person.category] || categoryBadge.Guru
                        }`}
                      >
                        {person.category}
                      </span>
                      {person.homeroomClass && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">
                          <GraduationCap className="w-3 h-3" />
                          {person.homeroomClass}
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-slate-900 text-sm truncate">{person.name}</p>
                    <p className="text-xs text-slate-600 truncate">{person.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(person)}
                    className="p-2 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 cursor-pointer"
                    title="Edit & ganti foto"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(person.id, person.name)}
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
