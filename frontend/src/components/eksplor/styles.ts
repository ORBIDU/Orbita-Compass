/** Gaya tombol pilihan kecil (jenjang, jenis) yang dipakai bersama halaman Eksplor. */
export const segmentClass = (active: boolean) =>
  `h-9 shrink-0 rounded-full px-4 text-[13px] font-semibold transition ${active ? "bg-space-2 text-white" : "bg-white text-space-2 shadow-card hover:bg-surface-soft"}`;

/** Kotak pilihan (select) bergaya sama dengan tombol pilihan. */
export const selectClass =
  "h-9 rounded-full border-0 bg-white pl-4 pr-9 text-[13px] font-semibold text-space-2 shadow-card focus:outline-none focus:ring-2 focus:ring-orbit-1/40";

/** Lebar isi halaman detail Eksplor (sama dengan DetailHero). */
export const DETAIL_CONTAINER = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
