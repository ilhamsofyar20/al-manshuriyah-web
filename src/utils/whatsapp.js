import { foundationInfo as defaultFoundation, units as defaultUnits } from '../data/schoolData';

/**
 * Membangun tautan WhatsApp (wa.me) dengan pesan terformat otomatis.
 */
export function buildWhatsAppUrl(phoneNumber, message) {
  const cleanNumber = String(phoneNumber || defaultFoundation.whatsappCenter).replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

/**
 * Menghasilkan pesan PPDB terstruktur untuk MTs Al-Manshuriyah.
 */
export function buildPpdbWhatsAppUrl({
  studentName,
  originSchool,
  parentName,
  parentPhone,
  notes,
  unitsMap = defaultUnits,
}) {
  const unit = unitsMap?.mts || defaultUnits.mts;
  const lines = [
    `Assalamu'alaikum Admin PPDB *${unit.name}*,`,
    '',
    'Saya bermaksud mendaftarkan / menanyakan informasi PPDB Tahun Ajaran 2027/2028 dengan data berikut:',
    `• *Nama Calon Siswa:* ${studentName || '-'}`,
    `• *Asal Sekolah (SD/MI):* ${originSchool || '-'}`,
    `• *Nama Orang Tua/Wali:* ${parentName || '-'}`,
    `• *No. HP / WhatsApp:* ${parentPhone || '-'}`,
  ];

  if (notes && notes.trim()) {
    lines.push(`• *Catatan/Pertanyaan:* ${notes.trim()}`);
  }

  lines.push('', 'Mohon informasi syarat berkas dan jadwal selanjutnya. Terima kasih.');

  return buildWhatsAppUrl(unit.whatsappAdmin, lines.join('\n'));
}
