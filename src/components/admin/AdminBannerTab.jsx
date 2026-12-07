import { useState } from 'react';
import { ArrowDown, ArrowUp, Image as ImageIcon, Plus, Save, Trash2, Upload } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

export default function AdminBannerTab({ onNotify }) {
  const { foundationInfo, galleryItems, saveFoundationInfo, uploadMediaFile } = useSchoolData();

  const initialSlides =
    Array.isArray(foundationInfo.bannerSlides) && foundationInfo.bannerSlides.length > 0
      ? foundationInfo.bannerSlides
      : (galleryItems || []).filter((item) => item?.image).slice(0, 5);

  const [slides, setSlides] = useState(initialSlides);
  const [newSlide, setNewSlide] = useState({
    title: '',
    tag: 'Kegiatan MTs',
    caption: '',
    image: '',
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleUploadImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadMediaFile(file);
      setNewSlide((prev) => ({ ...prev, image: publicUrl }));
      onNotify('Foto banner berhasil diunggah.');
    } catch (err) {
      onNotify(err.message || 'Gagal mengunggah foto banner.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleAddSlide = (e) => {
    e.preventDefault();
    if (!newSlide.image) {
      onNotify('Silakan upload foto banner terlebih dahulu.', 'error');
      return;
    }
    setSlides((prev) => [
      ...prev,
      {
        id: `banner-${Date.now()}`,
        title: newSlide.title.trim() || 'MTs Al-Manshuriyah',
        tag: newSlide.tag.trim(),
        caption: newSlide.caption.trim(),
        image: newSlide.image,
      },
    ]);
    setNewSlide({ title: '', tag: 'Kegiatan MTs', caption: '', image: '' });
  };

  const handleMove = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= slides.length) return;
    const next = [...slides];
    [next[idx], next[target]] = [next[target], next[idx]];
    setSlides(next);
  };

  const handleRemove = (idx) => {
    setSlides((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveFoundationInfo({
        ...foundationInfo,
        bannerSlides: slides,
      });
      onNotify('Banner halaman depan berhasil disimpan.');
    } catch (err) {
      onNotify(err.message || 'Gagal menyimpan banner.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Kelola Banner Halaman Depan</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Atur foto slider yang tampil di bagian paling atas halaman Beranda.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Menyimpan...' : 'Simpan Banner'}
        </button>
      </div>

      {/* Form Tambah Slide Baru */}
      <form
        onSubmit={handleAddSlide}
        className="rounded-2xl bg-white border border-amber-200 p-5 space-y-4"
      >
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Plus className="w-4 h-4 text-sky-600" />
          Tambah Foto Banner Baru
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Judul Banner *</label>
            <input
              type="text"
              required
              value={newSlide.title}
              onChange={(e) => setNewSlide((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Contoh: Penerimaan Peserta Didik Baru"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Label / Tag</label>
            <input
              type="text"
              value={newSlide.tag}
              onChange={(e) => setNewSlide((prev) => ({ ...prev, tag: e.target.value }))}
              placeholder="Contoh: SPMB 2026/2027"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Deskripsi Singkat
            </label>
            <input
              type="text"
              value={newSlide.caption}
              onChange={(e) => setNewSlide((prev) => ({ ...prev, caption: e.target.value }))}
              placeholder="Keterangan singkat yang muncul di bawah judul banner"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-3">
            {newSlide.image ? (
              <img
                src={newSlide.image}
                alt="Pratinjau banner"
                className="w-24 h-14 rounded-xl object-cover border border-amber-200"
              />
            ) : (
              <div className="w-24 h-14 rounded-xl bg-amber-50 border border-dashed border-amber-300 flex items-center justify-center text-amber-500">
                <ImageIcon className="w-5 h-5" />
              </div>
            )}
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? 'Mengunggah...' : newSlide.image ? 'Ganti Foto' : 'Upload Foto Banner'}
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadImage}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Tambahkan ke Daftar
          </button>
        </div>
      </form>

      {/* Daftar Slide Aktif */}
      <div className="space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900">
          Daftar Slide Banner ({slides.length})
        </h3>
        {slides.length === 0 ? (
          <div className="rounded-2xl bg-white border border-amber-200 p-6 text-center text-sm text-slate-500">
            Belum ada slide banner. Tambahkan foto di atas lalu klik <strong>Simpan Banner</strong>.
          </div>
        ) : (
          <div className="space-y-2.5">
            {slides.map((slide, idx) => (
              <div
                key={slide.id || idx}
                className="rounded-2xl bg-white border border-amber-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-24 h-14 rounded-xl object-cover border border-amber-100 shrink-0"
                  />
                  <div className="min-w-0">
                    {slide.tag && (
                      <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold mb-1">
                        {slide.tag}
                      </span>
                    )}
                    <p className="font-bold text-sm text-slate-900 truncate">{slide.title}</p>
                    {slide.caption && (
                      <p className="text-xs text-slate-500 truncate">{slide.caption}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, -1)}
                    disabled={idx === 0}
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    title="Geser ke atas"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 1)}
                    disabled={idx === slides.length - 1}
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    title="Geser ke bawah"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(idx)}
                    className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                    title="Hapus slide"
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
