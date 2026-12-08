import { useState } from 'react';
import { Pencil, Plus, Save, Trash2, Upload, X } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

const emptyForm = {
  date: new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }),
  title: '',
  excerpt: '',
  content: '',
  image: '',
  highlight: false,
};

export default function AdminNewsTab({ onNotify }) {
  const { newsItems, saveNewsItem, deleteNewsItem, uploadMediaFile } = useSchoolData();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      date: item.date,
      title: item.title,
      excerpt: item.excerpt,
      content: Array.isArray(item.content) ? item.content.join('\n\n') : item.content || '',
      image: item.image || '',
      highlight: Boolean(item.highlight),
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadMediaFile(file);
      setForm((prev) => ({ ...prev, image: publicUrl }));
      onNotify('Foto berita berhasil diunggah.');
    } catch (err) {
      onNotify(err.message || 'Gagal mengunggah foto berita.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveNewsItem({ ...form, category: 'MTs' }, editingId);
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
            {editingId ? 'Edit Berita MTs' : 'Tambah Berita Baru'}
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

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Tanggal</label>
          <input
            type="text"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Judul Berita *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Contoh: Kegiatan Pesantren Kilat Ramadhan MTs"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        {/* Upload Foto Berita */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-600">
            Foto Berita (Opsional)
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? 'Mengunggah...' : form.image ? 'Ganti Foto' : 'Upload Foto Berita'}
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
            {form.image && (
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, image: '' }))}
                className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold cursor-pointer"
              >
                Hapus Foto
              </button>
            )}
          </div>
          <input
            type="text"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="Atau tempel URL foto langsung"
            className="w-full px-3.5 py-1.5 rounded-xl border border-amber-200 bg-[#FFFDF7] text-xs"
          />
          {form.image && (
            <div className="rounded-xl overflow-hidden border border-amber-200 aspect-video bg-slate-100">
              <img src={form.image} alt="Pratinjau" className="w-full h-full object-cover" />
            </div>
          )}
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
          disabled={saving || uploading}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Terbitkan Berita'}
        </button>
      </form>

      {/* Daftar Berita */}
      <div className="lg:col-span-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            Daftar Berita MTs ({newsItems.length})
          </h2>
          <button
            type="button"
            onClick={() => onNotify('Semua perubahan daftar berita sudah tersimpan.')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Simpan Perubahan
          </button>
        </div>
        {newsItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-amber-200 p-4 flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-14 rounded-xl object-cover shrink-0 border border-amber-100"
                />
              )}
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-bold">
                    MTs
                  </span>
                  <span className="text-slate-500">{item.date}</span>
                </div>
                <p className="font-bold text-slate-900 text-sm">{item.title}</p>
                <p className="text-xs text-slate-600 line-clamp-2">{item.excerpt}</p>
              </div>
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
