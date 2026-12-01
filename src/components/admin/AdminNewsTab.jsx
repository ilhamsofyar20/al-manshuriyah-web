import { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

const emptyForm = {
  category: 'Yayasan',
  date: new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }),
  title: '',
  excerpt: '',
  content: '',
  highlight: false,
};

export default function AdminNewsTab({ onNotify }) {
  const { newsItems, saveNewsItem, deleteNewsItem } = useSchoolData();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      category: item.category,
      date: item.date,
      title: item.title,
      excerpt: item.excerpt,
      content: Array.isArray(item.content) ? item.content.join('\n\n') : item.content || '',
      highlight: Boolean(item.highlight),
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveNewsItem(form, editingId);
      onNotify(editingId ? 'Berita berhasil diperbarui.' : 'Berita baru berhasil diterbitkan.');
      resetForm();
    } catch (err) {
      onNotify(err.message || 'Gagal menyimpan berita.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNewsItem(id);
      if (editingId === id) resetForm();
      onNotify('Berita dihapus.');
    } catch (err) {
      onNotify(err.message || 'Gagal menghapus berita.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Form Tambah / Edit */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-2xl bg-white border border-amber-200 p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">
            {editingId ? 'Edit Berita' : 'Tambah Berita Baru'}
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
            <label className="block text-xs font-bold text-slate-600 mb-1">Kategori</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            >
              {['Yayasan', 'MI', 'MTs', 'MA'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Tanggal</label>
            <input
              type="text"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Judul Berita *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Contoh: Kegiatan Pesantren Kilat Ramadhan"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Ringkasan Singkat *</label>
          <textarea
            rows={2}
            required
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            placeholder="Tampil di kartu halaman beranda..."
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">
            Isi Lengkap (pisahkan paragraf dengan Enter)
          </label>
          <textarea
            rows={4}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Tulis isi artikel lengkap di sini..."
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Terbitkan Berita'}
        </button>
      </form>

      {/* Daftar Berita */}
      <div className="lg:col-span-7 space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">
          Daftar Berita ({newsItems.length})
        </h2>
        {newsItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-amber-200 p-4 flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-bold">
                  {item.category}
                </span>
                <span className="text-slate-500">{item.date}</span>
              </div>
              <p className="font-bold text-slate-900 text-sm">{item.title}</p>
              <p className="text-xs text-slate-600 line-clamp-2">{item.excerpt}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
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
                onClick={() => handleDelete(item.id)}
                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                title="Hapus"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
