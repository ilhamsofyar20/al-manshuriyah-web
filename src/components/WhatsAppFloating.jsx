import { useState } from 'react';
import { MessageCircle, X, ExternalLink } from 'lucide-react';
import { useSchoolData } from '../context/useSchoolData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function WhatsAppFloating() {
  const { foundationInfo, mtsUnit } = useSchoolData();
  const [open, setOpen] = useState(false);

  const contacts = [
    {
      label: mtsUnit.adminName,
      sub: 'Info pendaftaran & SPMB siswa baru',
      phone: mtsUnit.whatsappAdmin,
      badge: 'SPMB',
      badgeClass: 'bg-amber-100 text-amber-900',
    },
    {
      label: 'Tata Usaha / Sekretariat',
      sub: 'Informasi umum, surat & tamu',
      phone: foundationInfo.whatsappCenter,
      badge: 'TU MTs',
      badgeClass: 'bg-sky-100 text-sky-800',
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-[999] flex flex-col items-end">
      {open && (
        <div className="mb-3 w-80 rounded-2xl bg-white shadow-2xl border border-sky-100 overflow-hidden">
          <div className="bg-sky-700 text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">Tanya Admin MTs via WhatsApp</p>
              <p className="text-xs text-sky-100">Terhubung langsung dengan tim kami</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-sky-600 cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-2.5 space-y-1.5 bg-[#FFFDF7]">
            {contacts.map((c) => (
              <a
                key={c.badge}
                href={buildWhatsAppUrl(
                  c.phone,
                  `Assalamu'alaikum ${c.label}, saya ingin bertanya mengenai ${foundationInfo.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-amber-100 hover:border-sky-400 hover:bg-sky-50/50 transition-all group"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${c.badgeClass}`}>
                      {c.badge}
                    </span>
                    <span className="text-sm font-bold text-slate-800">{c.label}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{c.sub}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-sky-600 opacity-60 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-lg shadow-sky-600/30 transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Chat Admin WA</span>
      </button>
    </div>
  );
}
