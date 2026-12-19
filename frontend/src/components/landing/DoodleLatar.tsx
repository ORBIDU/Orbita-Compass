// Latar doodle tepi untuk section putih (gambar dari docs/design/publik/PROMPT_DOODLE.md):
// 24 doodle garis biru bertema antariksa dan belajar yang disusun satu per satu di tepi
// kiri dan kanan. Tiap doodle bergerak pelan: naik-turun, bergoyang, atau berputar.
// Polanya berupa "ubin" setinggi TILE px yang diulang ke bawah, dua versi bergantian
// supaya tidak terlihat berulang. Gerakan mati saat pengguna meminta animasi dikurangi.

const GAMBAR = import.meta.glob<string>("@/assets/doodle/*.png", { eager: true, import: "default" });
const doodle = (nama: Nama) => GAMBAR[`/src/assets/doodle/${nama}.png`];

type Nama =
  | "planet" | "bintang" | "bulan" | "roket" | "komet" | "satelit"
  | "teleskop" | "kilau" | "orbit" | "buku" | "pensil" | "topi"
  | "bohlam" | "kalkulator" | "tabung" | "jam" | "penggaris" | "jangka"
  | "sekolah" | "akar" | "pi" | "kuadrat" | "sigma" | "integral";

/** ayun = naik-turun, goyang = bergoyang kiri-kanan, putar = berputar sangat pelan. */
type Gerak = "ayun" | "goyang" | "putar";

const GERAK: Record<Gerak, string> = {
  ayun: "motion-safe:animate-ob-doodle-ayun",
  goyang: "motion-safe:animate-ob-doodle-goyang",
  putar: "motion-safe:animate-ob-doodle-putar",
};

interface Item {
  n: Nama;
  /** x dalam % lebar section (kiri < 14, kanan > 86), y dalam px di dalam satu ubin. */
  x: number;
  y: number;
  /** Lebar dalam px. */
  w: number;
  rot: number;
  g: Gerak;
}

const TILE = 720;

const UBIN_A: Item[] = [
  { n: "planet", x: 3, y: 30, w: 58, rot: -8, g: "putar" },
  { n: "akar", x: 10, y: 150, w: 40, rot: 8, g: "ayun" },
  { n: "buku", x: 2, y: 240, w: 46, rot: -8, g: "ayun" },
  { n: "roket", x: 9, y: 360, w: 38, rot: 24, g: "goyang" },
  { n: "bintang", x: 2, y: 480, w: 30, rot: 0, g: "putar" },
  { n: "kalkulator", x: 8, y: 560, w: 36, rot: -10, g: "ayun" },
  { n: "pi", x: 3, y: 660, w: 34, rot: 6, g: "goyang" },
  { n: "kilau", x: 92, y: 40, w: 36, rot: 0, g: "putar" },
  { n: "kuadrat", x: 87, y: 130, w: 38, rot: -8, g: "ayun" },
  { n: "satelit", x: 92, y: 220, w: 54, rot: -14, g: "goyang" },
  { n: "pensil", x: 88, y: 350, w: 40, rot: 10, g: "ayun" },
  { n: "bulan", x: 93, y: 460, w: 34, rot: -20, g: "goyang" },
  { n: "jam", x: 87, y: 560, w: 38, rot: 8, g: "ayun" },
  { n: "orbit", x: 91, y: 660, w: 56, rot: -6, g: "putar" },
];

const UBIN_B: Item[] = [
  { n: "komet", x: 5, y: 40, w: 50, rot: 0, g: "ayun" },
  { n: "bohlam", x: 2, y: 160, w: 42, rot: -6, g: "goyang" },
  { n: "sigma", x: 10, y: 270, w: 32, rot: 10, g: "ayun" },
  { n: "teleskop", x: 3, y: 360, w: 48, rot: 0, g: "goyang" },
  { n: "penggaris", x: 9, y: 480, w: 52, rot: -24, g: "ayun" },
  { n: "tabung", x: 3, y: 580, w: 38, rot: 8, g: "goyang" },
  { n: "topi", x: 89, y: 30, w: 50, rot: 10, g: "ayun" },
  { n: "bintang", x: 95, y: 140, w: 26, rot: 0, g: "putar" },
  { n: "sekolah", x: 87, y: 220, w: 52, rot: 0, g: "ayun" },
  { n: "integral", x: 94, y: 340, w: 28, rot: 10, g: "goyang" },
  { n: "planet", x: 88, y: 430, w: 52, rot: 160, g: "putar" },
  { n: "jangka", x: 94, y: 540, w: 36, rot: 14, g: "goyang" },
  { n: "kilau", x: 88, y: 650, w: 32, rot: 0, g: "putar" },
];

function Ubin({ items, ke }: { items: Item[]; ke: number }) {
  return (
    <div className="relative shrink-0" style={{ height: TILE }}>
      {items.map((it, i) => (
        <span key={i} className="absolute" style={{ left: `${it.x}%`, top: it.y, width: it.w, rotate: `${it.rot}deg` }}>
          <img
            src={doodle(it.n)}
            alt=""
            draggable={false}
            loading="lazy"
            className={`block h-auto w-full ${GERAK[it.g]}`}
            // Irama tiap doodle digeser supaya tidak bergerak serempak.
            style={{ animationDelay: `-${((i * 7 + ke * 3) % 11) * 0.6}s` }}
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Pasang sebagai anak pertama section terang yang diberi `relative isolate`. Doodle ada
 * di lapisan -z-10: di atas warna latar section, tapi di bawah semua isinya. `ubin` =
 * jumlah ubin yang digambar; sisanya terpotong overflow, jadi cukup angka yang longgar.
 */
export default function DoodleLatar({ ubin = 4, className = "opacity-[0.14] lg:opacity-[0.22]" }: { ubin?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 flex select-none flex-col overflow-hidden ${className}`}>
      {Array.from({ length: ubin }, (_, i) => (
        <Ubin key={i} items={i % 2 === 0 ? UBIN_A : UBIN_B} ke={i} />
      ))}
    </div>
  );
}
