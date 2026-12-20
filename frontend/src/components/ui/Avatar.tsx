/**
 * Foto profil bulat. Tanpa foto memakai gambar profil bawaan: siluet orang putih
 * di atas gradient biru. `initials` tetap diterima supaya pemanggil lama tidak berubah,
 * dan dipakai sebagai judul (tooltip) gambar bawaan.
 */
export default function Avatar({ src, initials, className = "" }: { src: string | null; initials: string; className?: string }) {
  if (src) return <img src={src} alt="" className={`shrink-0 rounded-full object-cover ${className}`} />;
  return (
    <span aria-hidden="true" title={initials} className={`relative flex shrink-0 items-end justify-center overflow-hidden rounded-full bg-gradient-orbit ${className}`}>
      <svg viewBox="0 0 40 40" className="h-full w-full" fill="none">
        <circle cx="20" cy="15.5" r="7" fill="white" fillOpacity="0.95" />
        <path d="M6 40c0-8.3 6.3-14 14-14s14 5.7 14 14Z" fill="white" fillOpacity="0.95" />
      </svg>
    </span>
  );
}
