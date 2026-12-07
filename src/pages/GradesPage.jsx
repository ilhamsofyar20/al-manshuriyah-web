import { useState } from 'react';
import { Award, BookOpen, GraduationCap, Lock, LogOut, Printer, User } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import AdminGradesTab from '../components/admin/AdminGradesTab';

export default function GradesPage() {
  const { studentGrades = [] } = useSchoolData();
  const [role, setRole] = useState('murid'); // 'murid' | 'guru'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeStudent, setActiveStudent] = useState(null);
  const [guruUnlocked, setGuruUnlocked] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (role === 'guru') {
      if (password.trim() === 'guru123') {
        setGuruUnlocked(true);
        return;
      }
      setError('Kata sandi Guru tidak valid (default: guru123).');
      return;
    }

    const found = studentGrades.find(
      (s) =>
        s.username.toLowerCase() === username.trim().toLowerCase() &&
        String(s.nis || s.password) === password.trim()
    );
    if (!found) {
      setError('Username atau NIS siswa tidak cocok.');
      return;
    }
    setActiveStudent(found);
  };

  if (guruUnlocked) {
    return (
      <div className="bg-[#FFFDF7] min-h-[75vh] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="rounded-3xl bg-white border border-amber-200 p-5 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Portal Guru — Upload Nilai Siswa
                </h1>
                <p className="text-xs text-slate-500">
                  Input nilai satuan atau unggah massal melalui file CSV.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setGuruUnlocked(false);
                setPassword('');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </div>

          {toast && (
            <div
              className={`rounded-2xl px-4 py-3 text-sm font-bold border ${
                toast.type === 'error'
                  ? 'bg-red-50 border-red-200 text-red-800'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}
            >
              {toast.message}
            </div>
          )}

          <AdminGradesTab onNotify={notify} />
        </div>
      </div>
    );
  }

  if (!activeStudent) {
    return (
      <div className="bg-[#FFFDF7] min-h-[75vh] flex items-center justify-center px-4 py-14">
        <div className="max-w-md w-full rounded-3xl bg-white border border-amber-200 shadow-lg p-7 sm:p-9 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mx-auto">
              <BookOpen className="w-7 h-7" />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
              <Lock className="w-3.5 h-3.5" />
              Portal Nilai MTs Al-Manshuriyah
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {role === 'guru' ? 'Login Guru' : 'Login Murid'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              {role === 'guru'
                ? 'Masuk sebagai Guru untuk menginput atau mengunggah nilai siswa.'
                : 'Masukkan Username dan Password / ID masing-masing untuk melihat nilai.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-amber-50 border border-amber-200">
            <button
              type="button"
              onClick={() => {
                setRole('murid');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                role === 'murid'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Login Murid
            </button>
            <button
              type="button"
              onClick={() => {
                setRole('guru');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                role === 'guru'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Login Guru
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}
            {role === 'murid' && (
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Username Murid
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Contoh: ahmad.fauzi"
                  className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                {role === 'guru' ? 'Kata Sandi Guru' : 'NIS / NISN Murid'}
              </label>
              <input
                type={role === 'guru' ? 'password' : 'text'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={role === 'guru' ? '••••••' : 'Contoh: 202607001'}
                className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md cursor-pointer"
            >
              {role === 'guru' ? 'Masuk ke Upload Nilai' : 'Lihat Nilai Saya'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const subjects = activeStudent.subjects || [];
  const average =
    subjects.length > 0
      ? (subjects.reduce((sum, s) => sum + (Number(s.nilai) || 0), 0) / subjects.length).toFixed(1)
      : '0.0';

  return (
    <div className="bg-[#FFFDF7] min-h-[75vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-3xl bg-white border border-amber-200 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {activeStudent.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600">
                NIS: <strong>{activeStudent.nis || '-'}</strong> · Kelas{' '}
                <strong>{activeStudent.kelas}</strong> · {activeStudent.semester}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Cetak / PDF
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStudent(null);
                setPassword('');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-amber-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 bg-sky-50 border-b border-amber-200 flex items-center justify-between">
            <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
              Daftar Nilai Mata Pelajaran
            </h2>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
              <Award className="w-3.5 h-3.5" />
              Rata-rata: {average}
            </span>
          </div>

          <div className="divide-y divide-amber-100">
            {subjects.map((subj, idx) => (
              <div
                key={idx}
                className="px-6 py-3.5 flex items-center justify-between text-sm hover:bg-amber-50/40"
              >
                <span className="font-semibold text-slate-800">{subj.mapel}</span>
                <span className="px-3 py-1 rounded-lg bg-sky-100 text-sky-900 font-extrabold">
                  {subj.nilai}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
