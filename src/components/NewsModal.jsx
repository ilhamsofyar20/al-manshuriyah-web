import { X, Calendar, Tag } from 'lucide-react';

export default function NewsModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-[#FFFDF7] border border-amber-200 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-sky-50 border-b border-sky-100">
          <div className="flex items-center gap-3 text-xs font-semibold text-sky-800">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-600 text-white">
              <Tag className="w-3 h-3" />
              {item.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-600">
              <Calendar className="w-3.5 h-3.5" />
              {item.date}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-sky-100 text-slate-600 cursor-pointer"
            aria-label="Tutup berita"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto space-y-4">
          {item.image && (
            <div className="rounded-2xl overflow-hidden border border-amber-200 aspect-video bg-sky-50">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </div>
          )}
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-snug">
            {item.title}
          </h2>
          <p className="text-sm font-medium text-sky-800 bg-amber-50 border border-amber-200/80 rounded-xl p-4">
            {item.excerpt}
          </p>
          <div className="space-y-3 text-slate-700 leading-relaxed text-sm md:text-base">
            {item.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
