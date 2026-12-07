import { useState } from 'react';
import { GraduationCap, Search, Users } from 'lucide-react';
import StaffAvatar from './StaffAvatar';

const categoryBadgeStyles = {
  Pimpinan: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  Guru: 'bg-sky-100 text-sky-800 border-sky-200',
  'Staff TU': 'bg-slate-100 text-slate-700 border-slate-200',
};

const filterTabs = ['Semua', 'Pimpinan', 'Guru', 'Wali Kelas', 'Staff TU'];

export default function StaffDirectory({
  staffList = [],
  title = 'Pimpinan, Guru & Staff TU',
  searchable = false,
}) {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [query, setQuery] = useState('');

  const normalized = staffList.map((item, idx) => ({
    id: item.id || `staff-${idx}`,
    name: item.name,
    category: item.category || 'Guru',
    role: item.role || 'Pendidik',
    homeroomClass: item.homeroomClass || '',
    photo: item.photo || '',
  }));

  const filtered = normalized.filter((item) => {
    const matchFilter =
      activeFilter === 'Semua'
        ? true
        : activeFilter === 'Wali Kelas'
          ? Boolean(item.homeroomClass.trim())
          : item.category === activeFilter;

    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.role.toLowerCase().includes(q) ||
      item.homeroomClass.toLowerCase().includes(q);

    return matchFilter && matchQuery;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Users className="w-6 h-6 text-sky-700" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{title}</h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {searchable && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama, mapel, kelas..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  activeFilter === tab
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-amber-200 hover:bg-sky-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-amber-200 p-8 text-center text-sm text-slate-500">
          Tidak ada data yang cocok dengan filter atau pencarian.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((person) => {
            const catCls = categoryBadgeStyles[person.category] || categoryBadgeStyles.Guru;
            return (
              <div
                key={person.id}
                className="rounded-2xl bg-white border border-amber-200/80 p-5 shadow-xs hover:border-sky-300 hover:shadow-md transition-all flex items-start gap-4"
              >
                <StaffAvatar
                  name={person.name}
                  photo={person.photo}
                  sizeClass="w-18 h-18 text-lg"
                />
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${catCls}`}
                    >
                      {person.category}
                    </span>
                    {person.homeroomClass && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                        <GraduationCap className="w-3 h-3" />
                        {person.homeroomClass}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                      {person.name}
                    </p>
                    <p className="text-xs text-sky-700 font-medium mt-0.5 leading-relaxed">
                      {person.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
