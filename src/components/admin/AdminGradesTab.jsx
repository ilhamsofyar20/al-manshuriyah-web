import { useState } from 'react';
import { Download, FileSpreadsheet, Plus, Save, Search, Trash2 } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';

const DEFAULT_SUBJECTS = [
  'Al-Qur’an Hadis',
  'Akidah Akhlak',
  'Fiqih',
  'Sejarah Kebudayaan Islam (SKI)',
  'Bahasa Arab',
  'Bahasa Indonesia',
  'Bahasa Inggris',
  'Matematika',
  'IPA Terpadu',
  'IPS Terpadu',
  'Pendidikan Pancasila (PKn)',
  'PJOK',
  'Informatika / TIK',
];

const createEmptyScores = () =>
  Object.fromEntries(DEFAULT_SUBJECTS.map((mapel) => [mapel, '']));

export default function AdminGradesTab({ onNotify }) {
  const { studentGrades = [], saveStudentGrades } = useSchoolData();
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [subjectsList, setSubjectsList] = useState(DEFAULT_SUBJECTS);
  const [newSubjectName, setNewSubjectName] = useState('');

  const [form, setForm] = useState({
    username: '',
    name: '',
    nis: '',
    kelas: '7A',
    semester: 'Ganjil 2026/2027',
    scores: createEmptyScores(),
  });

  const handleAddSubject = () => {
    const trimmed = newSubjectName.trim();
    if (!trimmed) return;
    if (subjectsList.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      onNotify('Mata pelajaran tersebut sudah ada di daftar.', 'error');
      return;
    }
    setSubjectsList((prev) => [...prev, trimmed]);
    setForm((prev) => ({ ...prev, scores: { ...prev.scores, [trimmed]: '' } }));
    setNewSubjectName('');
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!form.username.trim() || !form.nis.trim() || !form.name.trim()) {
      onNotify('Username, NIS/NISN, dan Nama Siswa wajib diisi.', 'error');
      return;
    }
    const subjects = Object.entries(form.scores)
      .filter(([, val]) => val !== '' && val !== null && val !== undefined)
      .map(([mapel, val]) => ({
        mapel,
        nilai: Number(val) || 0,
      }));

    if (subjects.length === 0) {
      onNotify('Isi minimal satu nilai mata pelajaran.', 'error');
      return;
    }
    const newRecord = {
      id: `siswa-${Date.now()}`,
      username: form.username.trim(),
      password: form.nis.trim(),
      name: form.name.trim(),
      nis: form.nis.trim(),
      kelas: form.kelas.trim(),
      semester: form.semester.trim(),
      subjects,
    };

    const existingIdx = studentGrades.findIndex(
      (s) => s.username.toLowerCase() === newRecord.username.toLowerCase()
    );
    const nextList =
      existingIdx >= 0
        ? studentGrades.map((s, i) => (i === existingIdx ? { ...newRecord, id: s.id } : s))
        : [newRecord, ...studentGrades];

    setSaving(true);
    try {
      await saveStudentGrades(nextList);
      onNotify(
        existingIdx >= 0
          ? `Nilai siswa ${newRecord.name} berhasil diperbarui.`
          : `Nilai siswa ${newRecord.name} berhasil ditambahkan.`
      );
      setForm((prev) => ({
        ...prev,
        username: '',
        name: '',
        nis: '',
        scores: createEmptyScores(),
      }));
    } catch (err) {
      onNotify(err.message || 'Gagal menyimpan nilai siswa.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadTemplate = () => {
    const csv = [
      'username,password,nama,nis,kelas,semester,mapel,nilai',
      'ahmad.fauzi,123456,Ahmad Fauzi,202607001,7A,Ganjil 2026/2027,Matematika,88',
      'ahmad.fauzi,123456,Ahmad Fauzi,202607001,7A,Ganjil 2026/2027,Bahasa Indonesia,90',
      'siti.aisyah,654321,Siti Aisyah,202607002,7A,Ganjil 2026/2027,Matematika,92',
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'template-nilai-siswa.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCsvUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length < 2) {
        onNotify('File CSV kosong atau tidak memiliki data.', 'error');
        return;
      }

      const mapByUser = new Map();
      studentGrades.forEach((s) => mapByUser.set(s.username.toLowerCase(), { ...s }));

      lines.slice(1).forEach((line) => {
        const cols = line.split(',').map((c) => c.trim());
        const [username, password, name, nis, kelas, semester, mapel, nilaiStr] = cols;
        if (!username || !mapel) return;
        const key = username.toLowerCase();
        const existing = mapByUser.get(key) || {
          id: `siswa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          username,
          password: password || nis || '123456',
          name: name || username,
          nis: nis || '',
          kelas: kelas || '7A',
          semester: semester || 'Ganjil 2026/2027',
          subjects: [],
        };
        const subjIdx = existing.subjects.findIndex(
          (s) => s.mapel.toLowerCase() === mapel.toLowerCase()
        );
        const entry = { mapel, nilai: Number(nilaiStr) || 0 };
        if (subjIdx >= 0) existing.subjects[subjIdx] = entry;
        else existing.subjects.push(entry);
        mapByUser.set(key, existing);
      });

      const merged = Array.from(mapByUser.values());
      setSaving(true);
      await saveStudentGrades(merged);
      onNotify(`Berhasil mengimpor nilai dari ${file.name} (${merged.length} siswa).`);
    } catch (err) {
      onNotify(err.message || 'Gagal membaca file CSV.', 'error');
    } finally {
      setSaving(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (id) => {
    const next = studentGrades.filter((s) => s.id !== id);
    try {
      await saveStudentGrades(next);
      onNotify('Data nilai siswa dihapus.');
    } catch (err) {
      onNotify(err.message || 'Gagal menghapus data.', 'error');
    }
  };

  const filtered = studentGrades.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.username.toLowerCase().includes(search.toLowerCase()) ||
      (s.kelas || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Upload & Kelola Nilai Siswa</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Input nilai per siswa atau upload massal melalui file CSV agar siswa dapat melihat
            nilainya di halaman <strong>Portal Nilai</strong>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadTemplate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-200 hover:bg-amber-50 text-slate-700 text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh Template CSV
          </button>
          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Upload CSV Nilai
            <input
              type="file"
              accept=".csv,text/csv"
              onChange={handleCsvUpload}
              className="hidden"
              disabled={saving}
            />
          </label>
        </div>
      </div>

      {/* Form Input Nilai Satuan */}
      <form
        onSubmit={handleAddStudent}
        className="rounded-2xl bg-white border border-amber-200 p-5 space-y-4"
      >
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Plus className="w-4 h-4 text-sky-600" />
          Input / Perbarui Nilai Siswa
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Username Siswa *
            </label>
            <input
              type="text"
              required
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="Contoh: ahmad.fauzi"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Nama Lengkap *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Ahmad Fauzi"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              NIS / NISN * <span className="font-normal text-slate-400">(sebagai password)</span>
            </label>
            <input
              type="text"
              required
              value={form.nis}
              onChange={(e) => setForm({ ...form, nis: e.target.value })}
              placeholder="202607001"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Kelas</label>
            <input
              type="text"
              value={form.kelas}
              onChange={(e) => setForm({ ...form, kelas: e.target.value })}
              placeholder="7A"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Semester</label>
            <input
              type="text"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              placeholder="Ganjil 2026/2027"
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-2">
            Input Nilai Mata Pelajaran (0 – 100, kosongkan jika belum ada nilai)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {subjectsList.map((mapel) => (
              <div
                key={mapel}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7]"
              >
                <span className="text-xs font-semibold text-slate-700 truncate" title={mapel}>
                  {mapel}
                </span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={form.scores[mapel]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      scores: { ...prev.scores, [mapel]: e.target.value },
                    }))
                  }
                  placeholder="0-100"
                  className="w-20 px-2.5 py-1 rounded-lg border border-amber-200 bg-white text-sm font-bold text-center focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <input
              type="text"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSubject();
                }
              }}
              placeholder="Tambah mata pelajaran lain (misal: Bahasa Sunda)"
              className="flex-1 min-w-[220px] px-3.5 py-2 rounded-xl border border-amber-200 bg-[#FFFDF7] text-xs"
            />
            <button
              type="button"
              onClick={handleAddSubject}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Mapel
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Menyimpan...' : 'Simpan Nilai Siswa'}
        </button>
      </form>

      {/* Daftar Nilai Siswa */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-extrabold text-slate-900">
            Data Nilai Tersimpan ({filtered.length})
          </h3>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, username, kelas..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-amber-200 bg-white text-xs"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          {filtered.map((student) => (
            <div
              key={student.id}
              className="rounded-2xl bg-white border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-slate-900">{student.name}</span>
                  <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800 text-[11px] font-bold">
                    Kelas {student.kelas}
                  </span>
                  <span className="text-xs text-slate-500">
                    Username: <strong>{student.username}</strong> · ID/Pass:{' '}
                    <strong>{student.password}</strong>
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  {student.semester} · {(student.subjects || []).length} mata pelajaran
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(student.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold cursor-pointer self-start sm:self-center"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
