import { useState } from 'react';
import { MessageCircle, Trash2, UserCheck } from 'lucide-react';
import { useSchoolData } from '../../context/useSchoolData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const statusOptions = [
  { value: 'baru', label: 'Baru Masuk', cls: 'bg-sky-100 text-sky-800' },
  { value: 'dihubungi', label: 'Sudah Dihubungi', cls: 'bg-amber-100 text-amber-900' },
  { value: 'berkas_lengkap', label: 'Berkas Lengkap', cls: 'bg-indigo-100 text-indigo-800' },
  { value: 'diterima', label: 'Diterima', cls: 'bg-emerald-100 text-emerald-800' },
];

export default function AdminPpdbTab({ onNotify }) {
  const { ppdbRegistrations, units, updatePpdbRegistrationStatus, deletePpdbRegistration } =
    useSchoolData();
  const [filterUnit, setFilterUnit] = useState('all');

  const filtered =
    filterUnit === 'all'
      ? ppdbRegistrations
      : ppdbRegistrations.filter((r) => r.unit_id === filterUnit);

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await updatePpdbRegistrationStatus(id, nextStatus);
      onNotify('Status pendaftar berhasil diperbarui.');
    } catch (err) {
      onNotify(err.message || 'Gagal memperbarui status.', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePpdbRegistration(id);
      onNotify('Data pendaftar dihapus.');
    } catch (err) {
      onNotify(err.message || 'Gagal menghapus data.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Rekap Pendaftar PPDB Masuk</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Calon siswa yang mengisi formulir di halaman PPDB otomatis tercatat di sini.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: `Semua (${ppdbRegistrations.length})` },
            { id: 'mi', label: 'MI' },
            { id: 'mts', label: 'MTs' },
            { id: 'ma', label: 'MA' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterUnit(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                filterUnit === tab.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-white border border-amber-200 text-slate-600 hover:bg-sky-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-amber-200 p-10 text-center space-y-2">
          <UserCheck className="w-8 h-8 text-sky-400 mx-auto" />
          <p className="font-bold text-slate-700 text-sm">Belum ada pendaftar masuk</p>
          <p className="text-xs text-slate-500">
            Saat orang tua mengirim formulir di halaman PPDB, datanya akan muncul di tabel ini.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-amber-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-sky-50 text-xs uppercase text-sky-900 border-b border-sky-100">
              <tr>
                <th className="px-4 py-3 font-bold">Jenjang</th>
                <th className="px-4 py-3 font-bold">Calon Siswa & Asal</th>
                <th className="px-4 py-3 font-bold">Orang Tua & Kontak</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100">
              {filtered.map((row) => {
                const unit = units[row.unit_id] || units.mi;
                const currentStatus =
                  statusOptions.find((s) => s.value === row.status) || statusOptions[0];
                const cleanPhone = String(row.parent_phone || '').replace(/^0/, '62');
                return (
                  <tr key={row.id} className="hover:bg-sky-50/40">
                    <td className="px-4 py-3.5 align-top">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-bold border ${unit.badgeClass}`}
                      >
                        {unit.code}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <p className="font-bold text-slate-900">{row.student_name}</p>
                      <p className="text-xs text-slate-500">Asal: {row.origin_school}</p>
                      {row.notes && (
                        <p className="text-xs text-sky-700 mt-1 italic">“{row.notes}”</p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <p className="font-semibold text-slate-800">{row.parent_name}</p>
                      <p className="text-xs text-slate-500">{row.parent_phone}</p>
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <select
                        value={row.status}
                        onChange={(e) => handleStatusChange(row.id, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border border-slate-200 cursor-pointer ${currentStatus.cls}`}
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3.5 align-top text-right">
                      <div className="inline-flex items-center gap-2">
                        <a
                          href={buildWhatsAppUrl(
                            cleanPhone,
                            `Assalamu'alaikum Bapak/Ibu ${row.parent_name}, menindaklanjuti pendaftaran PPDB ${unit.code} untuk ananda ${row.student_name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200"
                          title="Follow up via WhatsApp"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDelete(row.id)}
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                          title="Hapus data"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
