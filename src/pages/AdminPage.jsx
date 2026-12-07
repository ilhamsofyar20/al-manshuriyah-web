import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  CloudUpload,
  Database,
  ExternalLink,
  FileSpreadsheet,
  GraduationCap,
  Image,
  Lock,
  LogOut,
  Newspaper,
  RotateCcw,
  Settings,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import AdminPpdbTab from '../components/admin/AdminPpdbTab';
import AdminNewsTab from '../components/admin/AdminNewsTab';
import AdminGalleryTab from '../components/admin/AdminGalleryTab';
import AdminAchievementsTab from '../components/admin/AdminAchievementsTab';
import AdminStaffTab from '../components/admin/AdminStaffTab';
import AdminUnitsTab from '../components/admin/AdminUnitsTab';
import AdminSettingsTab from '../components/admin/AdminSettingsTab';
import AdminBannerTab from '../components/admin/AdminBannerTab';
import AdminGradesTab from '../components/admin/AdminGradesTab';

const tabs = [
  { id: 'SPMB', label: 'Pendaftar SPMB', icon: Users },
  { id: 'grades', label: 'Nilai Siswa', icon: FileSpreadsheet },
  { id: 'banner', label: 'Banner Beranda', icon: Image },
  { id: 'news', label: 'Berita', icon: Newspaper },
  { id: 'gallery', label: 'Galeri Foto', icon: Camera },
  { id: 'achievements', label: 'Prestasi', icon: Trophy },
  { id: 'staff', label: 'Guru & Staff TU', icon: UserCheck },
  { id: 'units', label: 'Akademik & Biaya MTs', icon: GraduationCap },
  { id: 'settings', label: 'Kontak, Visi & SPMB', icon: Settings },
];

export default function AdminPage() {
  const {
    isSupabaseConfigured,
    session,
    hasRemoteData,
    signInAdmin,
    signOutAdmin,
    seedInitialDataToSupabase,
    resetLocalPreview,
  } = useSchoolData();

  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('SPMB');
  const [toast, setToast] = useState(null);
  const [seeding, setSeeding] = useState(false);

  const isAuthenticated = isSupabaseConfigured ? Boolean(session) : previewUnlocked;

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    const { error } = await signInAdmin(email, password);
    setAuthLoading(false);
    if (error) {
      setAuthError('Email atau kata sandi admin tidak valid.');
    }
  };

  const handleSeed = async (replaceOld = false) => {
    setSeeding(true);
    try {
      await seedInitialDataToSupabase(replaceOld);
      notify('Data khusus MTs Al-Manshuriyah berhasil disinkronkan ke Supabase.');
    } catch (err) {
      notify(err.message || 'Gagal sinkronisasi data.', 'error');
    } finally {
      setSeeding(false);
    }
  };

  const needsInitialSeed =
    isSupabaseConfigured &&
    (!hasRemoteData.news || !hasRemoteData.gallery || !hasRemoteData.units || !hasRemoteData.settings);

  if (!isAuthenticated) {
    return (
      <div className="min-h-[75vh] bg-hero-warm bg-islamic-pattern flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-md rounded-3xl bg-white border border-amber-200 shadow-xl p-7 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <img
              src="/logo-almanshuriyah.png"
              alt="Logo MTs Al-Manshuriyah"
              className="w-16 h-16 mx-auto object-contain"
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
              <Lock className="w-3.5 h-3.5" />
              Portal Pengelola MTs Al-Manshuriyah
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900">Dashboard Admin</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Kelola berita, galeri kegiatan, informasi akademik, kontak WA, dan pendaftar SPMB.
            </p>
          </div>

          {isSupabaseConfigured ? (
            <form onSubmit={handleLogin} className="space-y-4">
              {authError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {authError}
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Email Admin</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@mtsalmanshuriyah.sch.id"
                  className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Kata Sandi</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl border border-amber-200 bg-[#FFFDF7] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer disabled:opacity-60"
              >
                {authLoading ? 'Memeriksa akun...' : 'Masuk ke Dashboard'}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-2 leading-relaxed">
                <p className="font-bold flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-amber-700" />
                  Supabase Belum Dihubungkan (.env)
                </p>
                <p>
                  Salin <code>.env.example</code> menjadi <code>.env</code> lalu isi{' '}
                  <code>VITE_SUPABASE_URL</code> & <code>VITE_SUPABASE_ANON_KEY</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewUnlocked(true)}
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer"
              >
                Buka Mode Pratinjau Dashboard
              </button>
            </div>
          )}

          <div className="text-center">
            <Link to="/" className="text-xs font-bold text-sky-700 hover:text-sky-800">
              ← Kembali ke Beranda Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFDF7] min-h-[80vh]">
      {/* Admin Header Strip */}
      <div className="bg-sky-900 text-white border-b border-sky-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo-almanshuriyah.png"
              alt="Logo MTs Al-Manshuriyah"
              className="w-10 h-10 object-contain bg-white/95 rounded-xl p-1"
            />
            <div>
              <h1 className="text-base sm:text-lg font-extrabold">
                Dashboard Admin MTs Al-Manshuriyah
              </h1>
              <p className="text-xs text-sky-200">
                {isSupabaseConfigured
                  ? `Terhubung ke Supabase (${session?.user?.email})`
                  : 'Mode Pratinjau Lokal (Perubahan tersimpan di browser ini)'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isSupabaseConfigured && (
              <button
                type="button"
                onClick={() => handleSeed(true)}
                disabled={seeding}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer disabled:opacity-60"
                title="Timpa data lama MI/MA dengan data awal khusus MTs"
              >
                <CloudUpload className="w-3.5 h-3.5" />
                {seeding ? 'Menyinkronkan...' : 'Reset ke Konten MTs'}
              </button>
            )}
            {!isSupabaseConfigured && (
              <button
                type="button"
                onClick={() => {
                  resetLocalPreview();
                  notify('Data pratinjau dikembalikan ke bawaan MTs.');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Data
              </button>
            )}
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Lihat Website
            </Link>
            <button
              type="button"
              onClick={() => {
                if (isSupabaseConfigured) signOutAdmin();
                else setPreviewUnlocked(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </div>

      {/* Main Admin Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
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

        {needsInitialSeed && (
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-sky-900">
              <strong>Database Supabase Belum Terisi Konten MTs:</strong> Klik tombol di samping
              untuk mengisi data awal MTs Al-Manshuriyah secara otomatis.
            </div>
            <button
              type="button"
              onClick={() => handleSeed(false)}
              disabled={seeding}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shrink-0 cursor-pointer disabled:opacity-60"
            >
              <CloudUpload className="w-4 h-4" />
              {seeding ? 'Menyinkronkan...' : 'Sinkronkan Data MTs ke Supabase'}
            </button>
          </div>
        )}

        {/* Sidebar + Active Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-3 lg:sticky lg:top-24 rounded-2xl bg-white border border-amber-200 p-3 space-y-1 shadow-sm">
            <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Menu Pengelola
            </p>
            <nav className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0 lg:w-full text-left ${
                      active
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-sky-50 hover:text-sky-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9 min-w-0">
            {activeTab === 'SPMB' && <AdminPpdbTab onNotify={notify} />}
            {activeTab === 'grades' && <AdminGradesTab onNotify={notify} />}
            {activeTab === 'banner' && <AdminBannerTab onNotify={notify} />}
            {activeTab === 'news' && <AdminNewsTab onNotify={notify} />}
            {activeTab === 'gallery' && <AdminGalleryTab onNotify={notify} />}
            {activeTab === 'achievements' && <AdminAchievementsTab onNotify={notify} />}
            {activeTab === 'staff' && <AdminStaffTab onNotify={notify} />}
            {activeTab === 'units' && <AdminUnitsTab onNotify={notify} />}
            {activeTab === 'settings' && <AdminSettingsTab onNotify={notify} />}
          </div>
        </div>
      </div>
    </div>
  );
}
