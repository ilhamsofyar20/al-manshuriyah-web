import { useState } from 'react';

function getInitials(name = '') {
  const words = name
    .replace(/^(H\.|Hj\.|Ust\.|Dr\.|Drs\.|Ir\.)\s+/gi, '')
    .split(/\s+/)
    .filter((w) => w && !w.includes('.'));
  if (words.length === 0) return 'MT';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function StaffAvatar({ name, photo, sizeClass = 'w-16 h-16 text-base' }) {
  const [failedUrl, setFailedUrl] = useState('');
  const showImage = Boolean(photo && failedUrl !== photo);

  if (showImage) {
    return (
      <img
        src={photo}
        alt={name}
        onError={() => setFailedUrl(photo)}
        className={`${sizeClass} rounded-2xl object-cover object-top border border-sky-200 bg-sky-50 shrink-0 shadow-xs`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 text-white font-extrabold flex items-center justify-center shrink-0 shadow-xs border border-sky-300/60 select-none`}
    >
      {getInitials(name)}
    </div>
  );
}
