import { useState } from 'react';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

export default function AdminGalleryTab({ onNotify }) {
  const { galleryItems, uploadMediaFile, addGalleryItem, deleteGalleryItem } = useSchoolData();

  const [category, setCategory] = useState('MI');
  const [tag, setTag] = useState('Kegiatan');
  const [date, setDate] = useState('Desember 2026');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadMediaFile(file);
      setImageUrl(publicUrl);
      onNotify('Foto berhasil diunggah dan siap disimpan.');
    } catch (err) {
      onNotify(err.message || 'Gagal mengunggah foto.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageUrl) {
      onNotify('Silakan unggah foto atau isi URL gambar terlebih dahulu.', 'error');
      return;
    }
    setSaving(true);
    try {
      await addGalleryItem({
        category,
        tag,
        date,
        title,
        caption,
        image: imageUrl,
      });
      setTitle('');
      setCaption('');
      setImageUrl('');
      onNotify('Foto kegiatan berhasil ditambahkan ke galeri.');
    } catch (err) {
      onNotify(err.message || 'Gagal menyimpan galeri.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteGalleryItem(id);
      onNotify('Foto galeri dihapus.');
    } catch (err) {
      onNotify(err.message || 'Gagal menghapus foto.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Form Upload Galeri */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-2xl bg-white border border-amber-200 p-6 space-y-4"
      >
        <h2 className="text-lg font-extrabold text-slate-900">Tambah Foto Galeri</h2>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Unit / Kategori</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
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
            <label className="block text-xs font-bold text-slate-600 mb-1">Label Kegiatan</label>
            <input
              type="text"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="Tahfidz / Sains / Pramuka"
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Bulan / Tahun</label>
            <input
              type="text"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Judul Foto *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Upacara Hari Santri"
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Keterangan Singkat</label>
          <textarea
            rows={2}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Deskripsi singkat kegiatan..."
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
          />
        </div>

        {/* Upload File */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-600">Upload Foto Kegiatan *</label>
          <label className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/60 hover:bg-sky-50 cursor-pointer text-center">
            <Upload className="w-6 h-6 text-sky-600 mb-1" />
            <span className="text-xs font-bold text-sky-800">
              {uploading ? 'Mengunggah foto...' : 'Pilih File Foto (JPG / PNG)'}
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
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Atau tempel URL gambar langsung"
            className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-xs"
          />
        </div>

        {imageUrl && (
          <div className="rounded-xl overflow-hidden border border-amber-200 aspect-video bg-slate-100">
            <img src={imageUrl} alt="Pratinjau" className="w-full h-full object-cover" />
          </div>
        )}

        <button
          type="submit"
          disabled={saving || uploading}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
        >
          <ImagePlus className="w-4 h-4" />
          {saving ? 'Menyimpan...' : 'Tambahkan ke Galeri'}
        </button>
      </form>

      {/* Daftar Galeri */}
      <div className="lg:col-span-7 space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">
          Daftar Foto Galeri ({galleryItems.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-amber-200 overflow-hidden flex flex-col"
            >
              <div className="aspect-video bg-sky-50 relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-sky-600 text-white text-[11px] font-bold">
                  {item.category}
                </span>
              </div>
              <div className="p-3.5 flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-slate-900 text-sm leading-snug">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.tag} · {item.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 shrink-0 cursor-pointer"
                  title="Hapus foto"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
